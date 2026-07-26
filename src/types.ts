export interface Service {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  deliverables: string[];
  results: string;
  idealFor: string;
  timeline: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: 'SEO' | 'Paid Ads' | 'Social Media' | 'Content' | 'Web Dev' | 'Strategy';
  excerpt: string;
  content: string;
  author: {
    name: string;
    title: string;
    avatar?: string;
  };
  date: string;
  readTime: string;
  image: string;
}

export interface Review {
  id: string;
  name: string;
  company: string;
  role: string;
  rating: number;
  reviewText: string;
  serviceUsed: string;
  date: string;
  verified: boolean;
  avatarInitials: string;
}

export interface Booking {
  id: string;
  name: string;
  phone: string;
  email: string;
  companyName: string;
  preferredService: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
  status: 'Confirmed' | 'Pending' | 'Completed';
  createdAt: string;
}

export interface User {
  name: string;
  email: string;
  isLoggedIn: boolean;
  role?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface ChatSpace {
  name: string;
  displayName?: string;
  type?: 'SPACE' | 'ROOM' | 'DM' | 'GROUP_CHAT';
  spaceType?: 'SPACE' | 'GROUP_CHAT' | 'DIRECT_MESSAGE';
  singleUserBotDm?: boolean;
  spaceThreadingState?: string;
  externalUserAllowed?: boolean;
}

export interface ChatUser {
  name?: string;
  displayName?: string;
  avatarUrl?: string;
  type?: 'HUMAN' | 'BOT';
}

export interface ChatMessage {
  name: string;
  sender?: ChatUser;
  createTime?: string;
  text?: string;
  formattedText?: string;
  space?: {
    name: string;
  };
}

export interface ChatMember {
  name: string;
  member?: ChatUser;
  state?: string;
  role?: string;
}

