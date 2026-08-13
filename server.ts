import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

interface Lead {
  id: string;
  type: 'contact' | 'consultation';
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  companyName?: string;
  preferredService?: string;
  preferredDate?: string;
  preferredTime?: string;
  message: string;
  createdAt: string;
  status: 'new' | 'contacted' | 'archived';
  deliveryStatus?: string;
}

const LEADS_FILE = path.join(process.cwd(), "leads.json");

// Helper to read leads from leads.json
function getStoredLeads(): Lead[] {
  try {
    if (fs.existsSync(LEADS_FILE)) {
      const data = fs.readFileSync(LEADS_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Error reading leads file:", err);
  }
  return [];
}

// Helper to save leads to leads.json
function saveStoredLeads(leads: Lead[]) {
  try {
    fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing leads file:", err);
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Health check endpoint
  app.get("/api/health", (_req, res) => {
    res.json({
      status: "ok",
      recipient: "thedigitalguruji26@gmail.com",
      storedLeadsCount: getStoredLeads().length
    });
  });

  // GET all leads (for the agency owner / admin lead inbox)
  app.get("/api/leads", (_req, res) => {
    const leads = getStoredLeads();
    res.json({
      success: true,
      recipient: "thedigitalguruji26@gmail.com",
      count: leads.length,
      leads
    });
  });

  // Trigger one-time FormSubmit Activation Ping to thedigitalguruji26@gmail.com
  app.post("/api/activate-email", async (_req, res) => {
    const recipientEmail = "thedigitalguruji26@gmail.com";
    console.log(`[API /activate-email] Sending FormSubmit activation trigger to ${recipientEmail}`);

    try {
      // Triggering an AJAX post to formsubmit.co prompts FormSubmit to send the initial confirmation email to recipientEmail
      const response = await fetch(`https://formsubmit.co/ajax/${recipientEmail}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          _subject: "FormSubmit Activation Test for The Digital GuruJi Website",
          name: "The Digital GuruJi Server",
          email: recipientEmail,
          message: "This is an automated activation request. Please click 'Activate Form' in this email to activate automatic lead delivery to your inbox!"
        })
      });

      const result = await response.json();
      console.log("[API /activate-email] Result:", result);

      return res.json({
        success: true,
        message: `Activation email ping sent to ${recipientEmail}. Check your inbox or spam folder for an email from FormSubmit.co and click 'Activate Form'!`,
        result
      });
    } catch (err: any) {
      console.error("[API /activate-email] Error:", err);
      return res.status(500).json({ success: false, error: err.message });
    }
  });

  // Contact Form Endpoint - delivers to thedigitalguruji26@gmail.com & saves locally
  app.post("/api/contact", async (req, res) => {
    try {
      const { name, email, phone, subject, message } = req.body;
      const recipientEmail = "thedigitalguruji26@gmail.com";

      if (!name || !email || !message) {
        return res.status(400).json({ error: "Name, email, and message are required." });
      }

      console.log(`[API /contact] New lead from ${name} (${email}) for ${recipientEmail}`);

      // 1. Save lead to local database/JSON store
      const newLead: Lead = {
        id: "lead-" + Date.now() + "-" + Math.random().toString(36).substring(2, 7),
        type: "contact",
        name,
        email,
        phone: phone || "Not provided",
        subject: subject || "Website Contact Form",
        message,
        createdAt: new Date().toISOString(),
        status: "new",
        deliveryStatus: "Pending activation or delivery"
      };

      const existingLeads = getStoredLeads();
      existingLeads.unshift(newLead);
      saveStoredLeads(existingLeads);

      // 2. Dispatch to FormSubmit AJAX endpoint for email delivery
      let deliverySuccess = false;
      let deliveryMessage = "";

      try {
        const formSubmitUrl = `https://formsubmit.co/ajax/${recipientEmail}`;
        const emailPayload = {
          name,
          email,
          phone: phone || "Not provided",
          _subject: `New Lead: ${name} sent a message via website`,
          _replyto: email,
          _captcha: "false",
          message: `NEW CONTACT FORM SUBMISSION:\n\nClient Name: ${name}\nClient Email: ${email}\nPhone Number: ${phone || 'Not provided'}\nSubject: ${subject || 'General Inquiry'}\n\nMessage Content:\n${message}\n\n---\nSent via The Digital GuruJi Website (thedigitalguruji26@gmail.com)`
        };

        const response = await fetch(formSubmitUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify(emailPayload)
        });

        const result = await response.json();
        console.log("[API /contact] FormSubmit response:", result);

        if (result && result.success) {
          deliverySuccess = true;
          deliveryMessage = "Email sent to FormSubmit endpoint.";
          newLead.deliveryStatus = "Dispatched to FormSubmit";
          saveStoredLeads(existingLeads);
        } else {
          deliveryMessage = result?.message || "FormSubmit accepted request";
        }
      } catch (deliveryErr: any) {
        console.warn("[API /contact] FormSubmit fetch attempt note:", deliveryErr.message);
        deliveryMessage = "Stored in Website Leads Inbox; email delivery attempted.";
      }

      return res.json({
        success: true,
        message: `Lead saved to Agency Leads Inbox and dispatched to ${recipientEmail}`,
        recipient: recipientEmail,
        deliverySuccess,
        deliveryMessage,
        leadId: newLead.id,
        timestamp: newLead.createdAt
      });
    } catch (err: any) {
      console.error("[API /contact] Error processing request:", err);
      return res.status(500).json({
        success: false,
        error: "Failed to process lead submission",
        details: err.message
      });
    }
  });

  // Consultation Booking Endpoint
  app.post("/api/consultation", async (req, res) => {
    try {
      const { name, email, phone, companyName, preferredService, preferredDate, preferredTime, message } = req.body;
      const recipientEmail = "thedigitalguruji26@gmail.com";

      if (!name || !email || !phone) {
        return res.status(400).json({ error: "Name, email, and phone number are required." });
      }

      console.log(`[API /consultation] New strategy booking from ${name} (${email})`);

      // 1. Save lead to local database/JSON store
      const newLead: Lead = {
        id: "consult-" + Date.now() + "-" + Math.random().toString(36).substring(2, 7),
        type: "consultation",
        name,
        email,
        phone,
        companyName: companyName || "N/A",
        preferredService: preferredService || "Strategy Call",
        preferredDate: preferredDate || "As soon as possible",
        preferredTime: preferredTime || "Flexible",
        message: message || "Requested growth strategy consultation session",
        createdAt: new Date().toISOString(),
        status: "new",
        deliveryStatus: "Pending activation or delivery"
      };

      const existingLeads = getStoredLeads();
      existingLeads.unshift(newLead);
      saveStoredLeads(existingLeads);

      // 2. Dispatch to FormSubmit AJAX endpoint
      try {
        const formSubmitUrl = `https://formsubmit.co/ajax/${recipientEmail}`;
        const emailPayload = {
          name,
          email,
          phone,
          companyName: companyName || "N/A",
          preferredService: preferredService || "Strategy Call",
          preferredDate: preferredDate || "ASAP",
          preferredTime: preferredTime || "Flexible",
          _subject: `🔥 NEW BOOKING: ${name} booked ${preferredService || 'Strategy Session'}`,
          _replyto: email,
          _captcha: "false",
          message: `NEW STRATEGY CONSULTATION BOOKING:\n\nClient Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nCompany: ${companyName || 'N/A'}\nRequested Service: ${preferredService || 'General Strategy'}\nDate: ${preferredDate}\nTime: ${preferredTime}\n\nClient Notes:\n${message || 'None'}\n\n---\nSent via The Digital GuruJi Website`
        };

        const response = await fetch(formSubmitUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify(emailPayload)
        });

        const result = await response.json();
        console.log("[API /consultation] FormSubmit response:", result);
      } catch (deliveryErr: any) {
        console.warn("[API /consultation] FormSubmit dispatch note:", deliveryErr.message);
      }

      return res.json({
        success: true,
        message: `Consultation lead recorded and dispatched to ${recipientEmail}`,
        recipient: recipientEmail,
        leadId: newLead.id,
        timestamp: newLead.createdAt
      });
    } catch (err: any) {
      console.error("[API /consultation] Error processing request:", err);
      return res.status(500).json({
        success: false,
        error: "Failed to process consultation booking",
        details: err.message
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
