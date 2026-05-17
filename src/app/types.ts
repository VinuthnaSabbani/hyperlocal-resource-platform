// Types for the platform

export type UrgencyLevel = 'low' | 'medium' | 'high' | 'critical';
export type PostStatus = 'pending' | 'matched' | 'completed' | 'cancelled';
export type UserRole = 'donor' | 'recipient' | 'volunteer' | 'admin';
export type ResourceCategory = 'food' | 'clothes' | 'books' | 'medical' | 'shelter' | 'other';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  trustScore: number;
  donationsCompleted: number;
  requestsCompleted: number;
  joinedDate: string;
  avatar?: string;
}

export interface Post {
  id: string;
  type: 'donation' | 'request';
  userId: string;
  userName: string;
  userAvatar?: string;
  category: ResourceCategory;
  title: string;
  description: string;
  quantity: string;
  urgency: UrgencyLevel;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  status: PostStatus;
  createdAt: string;
  expiresAt?: string;
  matchedWith?: string;
  completedAt?: string;
  images?: string[];
}

export interface Match {
  id: string;
  postId: string;
  donorId: string;
  recipientId: string;
  status: PostStatus;
  createdAt: string;
  completedAt?: string;
  rating?: number;
  feedback?: string;
}

export interface Message {
  id: string;
  matchId: string;
  senderId: string;
  text: string;
  timestamp: string;
  read: boolean;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'match' | 'message' | 'status_update' | 'urgent_request';
  title: string;
  message: string;
  postId?: string;
  matchId?: string;
  read: boolean;
  createdAt: string;
}

export interface Stats {
  totalDonations: number;
  totalRequests: number;
  totalMatches: number;
  activeUsers: number;
  resourcesShared: number;
  impactScore: number;
}
