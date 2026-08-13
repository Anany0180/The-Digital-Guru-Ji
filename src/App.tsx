import React, { useState, useEffect } from 'react';
import { User, Booking, Review, Service, BlogPost } from './types';
import { reviewsData } from './data/reviewsData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { AboutSection } from './components/AboutSection';
import { BlogSection } from './components/BlogSection';
import { ReviewsSection } from './components/ReviewsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { MobileStickyCTA } from './components/MobileStickyCTA';

// Modals
import { ConsultationModal } from './components/modals/ConsultationModal';
import { AuthModal } from './components/modals/AuthModal';
import { UserBookingsModal } from './components/modals/UserBookingsModal';
import { ReviewModal } from './components/modals/ReviewModal';
import { ServiceDetailModal } from './components/modals/ServiceDetailModal';
import { BlogReaderModal } from './components/modals/BlogReaderModal';
import { PrivacyPolicyModal } from './components/modals/PrivacyPolicyModal';
import { LeadsInboxModal } from './components/modals/LeadsInboxModal';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');

  // Modals state
  const [consultationModalOpen, setConsultationModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState('');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [bookingsModalOpen, setBookingsModalOpen] = useState(false);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);
  const [leadsInboxModalOpen, setLeadsInboxModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedBlogPost, setSelectedBlogPost] = useState<BlogPost | null>(null);

  // App persistent state
  const [currentUser, setCurrentUser] = useState<User>({
    name: 'Guest Client',
    email: '',
    isLoggedIn: false
  });

  const [reviewsList, setReviewsList] = useState<Review[]>(reviewsData);

  const [userBookings, setUserBookings] = useState<Booking[]>([
    {
      id: 'bk-sample',
      name: 'Kayal Enterprise',
      phone: '+91 7668763854',
      email: 'thedigitalguruji26@gmail.com',
      companyName: 'Kayal Enterprise',
      preferredService: 'Google & Meta Ads (Performance Marketing)',
      preferredDate: '2026-07-28',
      preferredTime: '11:30 AM IST',
      message: 'Looking to double our e-commerce monthly sales with Meta Ads.',
      status: 'Confirmed',
      createdAt: 'Jul 20, 2026'
    }
  ]);

  // Handle smooth scroll navigation
  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const elem = document.getElementById(sectionId);
    if (elem) {
      const navHeight = 80;
      const elementPosition = elem.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - navHeight,
        behavior: 'smooth'
      });
    }
  };

  // Scroll listener to highlight active section in navbar
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'services', 'about', 'blog', 'reviews', 'contact'];
      const scrollPosition = window.scrollY + 120;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenConsultation = (serviceName?: string) => {
    if (serviceName) {
      setPreselectedService(serviceName);
    } else {
      setPreselectedService('Google & Meta Ads (Performance Marketing)');
    }
    setConsultationModalOpen(true);
  };

  const handleAddBooking = (newBooking: Booking) => {
    setUserBookings([newBooking, ...userBookings]);
    // Auto populate logged in user if empty
    if (!currentUser.isLoggedIn) {
      setCurrentUser({
        name: newBooking.name,
        email: newBooking.email,
        isLoggedIn: true,
        role: 'Client'
      });
    }
  };

  const handleAddReview = (newReview: Review) => {
    setReviewsList([newReview, ...reviewsList]);
  };

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  const handleLogout = () => {
    setCurrentUser({
      name: 'Guest Client',
      email: '',
      isLoggedIn: false
    });
  };

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white selection:text-black antialiased">
      
      {/* Sticky Global Navbar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenConsultation={() => handleOpenConsultation()}
        onOpenAuth={() => setAuthModalOpen(true)}
        onOpenBookings={() => setBookingsModalOpen(true)}
        onOpenPrivacyPolicy={() => setPrivacyModalOpen(true)}
        onOpenLeadsInbox={() => setLeadsInboxModalOpen(true)}
        currentUser={currentUser}
        userBookings={userBookings}
        onLogout={handleLogout}
      />

      {/* Main Page Content */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          onOpenConsultation={() => handleOpenConsultation()}
          onExploreServices={() => handleNavigate('services')}
        />

        {/* 2. Services Section */}
        <ServicesSection
          onSelectService={(service) => setSelectedService(service)}
          onBookService={(serviceTitle) => handleOpenConsultation(serviceTitle)}
        />

        {/* 3. About Us Section */}
        <AboutSection
          onOpenConsultation={() => handleOpenConsultation()}
        />

        {/* 4. Blog Section */}
        <BlogSection
          onSelectPost={(post) => setSelectedBlogPost(post)}
        />

        {/* 5. Reviews Section */}
        <ReviewsSection
          reviews={reviewsList}
          onOpenLeaveReview={() => setReviewModalOpen(true)}
        />

        {/* 6. Contact Us Section */}
        <ContactSection />
      </main>

      {/* 7. Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenConsultation={() => handleOpenConsultation()}
        onOpenPrivacyPolicy={() => setPrivacyModalOpen(true)}
        onOpenLeadsInbox={() => setLeadsInboxModalOpen(true)}
      />

      {/* Floating Interactive Elements */}
      <FloatingWhatsApp />
      <MobileStickyCTA onOpenConsultation={() => handleOpenConsultation()} />

      {/* Modals */}
      <ConsultationModal
        isOpen={consultationModalOpen}
        onClose={() => setConsultationModalOpen(false)}
        preselectedService={preselectedService}
        onAddBooking={handleAddBooking}
      />

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onLogin={handleLogin}
      />

      <UserBookingsModal
        isOpen={bookingsModalOpen}
        onClose={() => setBookingsModalOpen(false)}
        user={currentUser}
        bookings={userBookings}
        onOpenConsultation={() => handleOpenConsultation()}
      />

      <ReviewModal
        isOpen={reviewModalOpen}
        onClose={() => setReviewModalOpen(false)}
        onAddReview={handleAddReview}
      />

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBookService={(serviceTitle) => handleOpenConsultation(serviceTitle)}
      />

      <BlogReaderModal
        post={selectedBlogPost}
        onClose={() => setSelectedBlogPost(null)}
        onOpenConsultation={() => handleOpenConsultation()}
      />

      <PrivacyPolicyModal
        isOpen={privacyModalOpen}
        onClose={() => setPrivacyModalOpen(false)}
        onOpenConsultation={() => handleOpenConsultation()}
      />

      <LeadsInboxModal
        isOpen={leadsInboxModalOpen}
        onClose={() => setLeadsInboxModalOpen(false)}
      />

    </div>
  );
}
