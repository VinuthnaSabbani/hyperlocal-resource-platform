import { User, Post, Match, Stats } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    role: 'donor',
    location: {
      lat: 40.7128,
      lng: -74.0060,
      address: '123 Main St, New York, NY'
    },
    trustScore: 95,
    donationsCompleted: 12,
    requestsCompleted: 3,
    joinedDate: '2024-01-15',
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'michael@example.com',
    role: 'recipient',
    location: {
      lat: 40.7580,
      lng: -73.9855,
      address: '456 Park Ave, New York, NY'
    },
    trustScore: 88,
    donationsCompleted: 2,
    requestsCompleted: 8,
    joinedDate: '2024-02-10',
  },
  {
    id: '3',
    name: 'Admin User',
    email: 'admin@example.com',
    role: 'admin',
    location: {
      lat: 40.7489,
      lng: -73.9680,
      address: 'Platform HQ, New York, NY'
    },
    trustScore: 100,
    donationsCompleted: 0,
    requestsCompleted: 0,
    joinedDate: '2023-12-01',
  }
];

export const mockPosts: Post[] = [
  {
    id: 'p1',
    type: 'donation',
    userId: '1',
    userName: 'Sarah Johnson',
    category: 'food',
    title: 'Fresh Groceries Available',
    description: 'I have extra groceries including rice, pasta, canned goods, and fresh vegetables. Pick up today!',
    quantity: '10 bags',
    urgency: 'low',
    location: {
      lat: 40.7128,
      lng: -74.0060,
      address: '123 Main St, New York, NY'
    },
    status: 'pending',
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 mins ago
  },
  {
    id: 'p2',
    type: 'request',
    userId: '2',
    userName: 'Michael Chen',
    category: 'medical',
    title: 'Urgent: Need First Aid Supplies',
    description: 'Looking for basic first aid supplies - bandages, antiseptic, pain relievers. Family emergency.',
    quantity: '1 kit',
    urgency: 'critical',
    location: {
      lat: 40.7580,
      lng: -73.9855,
      address: '456 Park Ave, New York, NY'
    },
    status: 'pending',
    createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(), // 15 mins ago
  },
  {
    id: 'p3',
    type: 'donation',
    userId: '1',
    userName: 'Sarah Johnson',
    category: 'clothes',
    title: 'Winter Clothing Collection',
    description: 'Gently used winter jackets, sweaters, and boots. Various sizes available for adults and children.',
    quantity: '20 items',
    urgency: 'medium',
    location: {
      lat: 40.7128,
      lng: -74.0060,
      address: '123 Main St, New York, NY'
    },
    status: 'pending',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
  },
  {
    id: 'p4',
    type: 'request',
    userId: '2',
    userName: 'Emily Rodriguez',
    category: 'books',
    title: 'Textbooks for College Student',
    description: 'Need mathematics and science textbooks for upcoming semester. Any condition acceptable.',
    quantity: '5 books',
    urgency: 'low',
    location: {
      lat: 40.7489,
      lng: -73.9680,
      address: '789 University Ave, New York, NY'
    },
    status: 'pending',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), // 5 hours ago
  },
  {
    id: 'p5',
    type: 'donation',
    userId: '1',
    userName: 'David Kim',
    category: 'food',
    title: 'Bakery Items - Fresh Today',
    description: 'Leftover bakery items from my shop. Fresh bread, pastries, and cakes. Must collect today!',
    quantity: '30 items',
    urgency: 'high',
    location: {
      lat: 40.7614,
      lng: -73.9776,
      address: '321 Broadway, New York, NY'
    },
    status: 'pending',
    createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(), // 45 mins ago
  },
  {
    id: 'p6',
    type: 'request',
    userId: '2',
    userName: 'Jennifer Martinez',
    category: 'shelter',
    title: 'Emergency Shelter Needed',
    description: 'Family of 4 needs temporary shelter due to apartment flooding. Need help urgently.',
    quantity: '1 room',
    urgency: 'critical',
    location: {
      lat: 40.7282,
      lng: -73.9942,
      address: '555 East St, New York, NY'
    },
    status: 'matched',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 1).toISOString(), // 1 hour ago
    matchedWith: 'm1',
  },
  {
    id: 'p7',
    type: 'donation',
    userId: '1',
    userName: 'Robert Wilson',
    category: 'medical',
    title: 'Medical Supplies Available',
    description: 'Unused medical supplies including masks, gloves, thermometers, and basic medications.',
    quantity: '50 units',
    urgency: 'medium',
    location: {
      lat: 40.7484,
      lng: -73.9857,
      address: '234 Health Plaza, New York, NY'
    },
    status: 'completed',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
    completedAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(), // 12 hours ago
  },
  {
    id: 'p8',
    type: 'request',
    userId: '2',
    userName: 'Lisa Anderson',
    category: 'clothes',
    title: 'Children\'s Clothes Needed',
    description: 'Looking for children\'s clothes (ages 5-10). Any season welcome. Growing family needs support.',
    quantity: '15 items',
    urgency: 'medium',
    location: {
      lat: 40.7580,
      lng: -73.9855,
      address: '678 Family St, New York, NY'
    },
    status: 'pending',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(), // 3 hours ago
  },
];

export const mockMatches: Match[] = [
  {
    id: 'm1',
    postId: 'p6',
    donorId: '1',
    recipientId: '2',
    status: 'matched',
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  },
  {
    id: 'm2',
    postId: 'p7',
    donorId: '1',
    recipientId: '2',
    status: 'completed',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    completedAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
    rating: 5,
    feedback: 'Very helpful and responsive!',
  },
];

export const mockStats: Stats = {
  totalDonations: 1247,
  totalRequests: 892,
  totalMatches: 654,
  activeUsers: 3456,
  resourcesShared: 8932,
  impactScore: 95,
};
