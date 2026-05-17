import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Heart, Mail, Lock, User, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { generateId } from '../utils/helpers';

export const Auth: React.FC = () => {
  const navigate = useNavigate();
  const { setCurrentUser } = useApp();
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'donor' as 'donor' | 'recipient' | 'volunteer',
    address: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock authentication - in real app, this would call an API
    const user = {
      id: generateId(),
      name: formData.name || formData.email.split('@')[0],
      email: formData.email,
      role: formData.role,
      location: {
        lat: 40.7128 + (Math.random() - 0.5) * 0.1,
        lng: -74.0060 + (Math.random() - 0.5) * 0.1,
        address: formData.address || '123 Main St, New York, NY',
      },
      trustScore: 85,
      donationsCompleted: 0,
      requestsCompleted: 0,
      joinedDate: new Date().toISOString(),
    };

    setCurrentUser(user);
    navigate('/dashboard');
  };

  const handleDemoLogin = (role: 'donor' | 'recipient' | 'admin') => {
    const demoUsers = {
      donor: {
        id: '1',
        name: 'Sarah Johnson',
        email: 'sarah@example.com',
        role: 'donor' as const,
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
      recipient: {
        id: '2',
        name: 'Michael Chen',
        email: 'michael@example.com',
        role: 'recipient' as const,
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
      admin: {
        id: '3',
        name: 'Admin User',
        email: 'admin@example.com',
        role: 'admin' as const,
        location: {
          lat: 40.7489,
          lng: -73.9680,
          address: 'Platform HQ, New York, NY'
        },
        trustScore: 100,
        donationsCompleted: 0,
        requestsCompleted: 0,
        joinedDate: '2023-12-01',
      },
    };

    setCurrentUser(demoUsers[role]);
    navigate(role === 'admin' ? '/admin' : '/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-green-500 rounded-2xl mb-4">
            <Heart className="w-10 h-10 text-white" fill="white" />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
            CareConnect
          </h1>
          <p className="text-gray-600 mt-2">
            {isLogin ? 'Welcome back!' : 'Join our community'}
          </p>
        </div>

        {/* Auth Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
          <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 rounded-lg font-medium transition-all ${
                isLogin ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 rounded-lg font-medium transition-all ${
                !isLogin ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600'
              }`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="John Doe"
                    required={!isLogin}
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {!isLogin && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    I want to
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value as any })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="donor">Donate Resources</option>
                    <option value="recipient">Request Help</option>
                    <option value="volunteer">Volunteer</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Address
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="123 Main St, City, State"
                    />
                  </div>
                </div>
              </>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-blue-600 to-green-500 text-white rounded-lg font-medium hover:from-blue-700 hover:to-green-600 transition-all shadow-lg hover:shadow-xl"
            >
              {isLogin ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          {/* Demo Login Buttons */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-600 mb-3 text-center font-medium">Quick Demo Access:</p>
            <div className="space-y-2">
              <button
                onClick={() => handleDemoLogin('donor')}
                className="w-full py-2 text-sm bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-all border border-green-200"
              >
                🎁 Demo as Donor (Sarah Johnson)
              </button>
              <button
                onClick={() => handleDemoLogin('recipient')}
                className="w-full py-2 text-sm bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-all border border-blue-200"
              >
                🙏 Demo as Recipient (Michael Chen)
              </button>
              <button
                onClick={() => handleDemoLogin('admin')}
                className="w-full py-2 text-sm bg-purple-50 text-purple-700 rounded-lg hover:bg-purple-100 transition-all border border-purple-200"
              >
                📊 Demo as Admin (View Analytics)
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};