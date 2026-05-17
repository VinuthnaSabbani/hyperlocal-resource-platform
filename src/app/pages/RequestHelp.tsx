import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, MapPin, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ResourceCategory, UrgencyLevel } from '../types';
import { generateId } from '../utils/helpers';

export const RequestHelp: React.FC = () => {
  const navigate = useNavigate();
  const { currentUser, addPost } = useApp();
  const [formData, setFormData] = useState({
    category: 'food' as ResourceCategory,
    title: '',
    description: '',
    quantity: '',
    urgency: 'medium' as UrgencyLevel,
    address: currentUser?.location.address || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!currentUser) return;

    const newPost = {
      id: generateId(),
      type: 'request' as const,
      userId: currentUser.id,
      userName: currentUser.name,
      userAvatar: currentUser.avatar,
      category: formData.category,
      title: formData.title,
      description: formData.description,
      quantity: formData.quantity,
      urgency: formData.urgency,
      location: {
        lat: currentUser.location.lat + (Math.random() - 0.5) * 0.01,
        lng: currentUser.location.lng + (Math.random() - 0.5) * 0.01,
        address: formData.address,
      },
      status: 'pending' as const,
      createdAt: new Date().toISOString(),
    };

    addPost(newPost);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Request Help 🙏</h1>
          <p className="text-gray-600">
            Let nearby donors know what you need
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <div className="space-y-6">
            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What do you need? *
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as ResourceCategory })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="food">🍽️ Food</option>
                <option value="clothes">👕 Clothes</option>
                <option value="books">📚 Books</option>
                <option value="medical">🏥 Medical Supplies</option>
                <option value="shelter">🏠 Shelter</option>
                <option value="other">📦 Other</option>
              </select>
            </div>

            {/* Urgency Level */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Urgency Level *
              </label>
              <select
                value={formData.urgency}
                onChange={(e) => setFormData({ ...formData, urgency: e.target.value as UrgencyLevel })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="low">Low - Can Wait</option>
                <option value="medium">Medium - Need Soon</option>
                <option value="high">High - Urgent</option>
                <option value="critical">Critical - Emergency</option>
              </select>
              {formData.urgency === 'critical' && (
                <div className="mt-2 flex items-start space-x-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-red-700">
                    Critical requests will be prioritized and shown to nearby donors immediately
                  </p>
                </div>
              )}
            </div>

            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Request Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g., Need Food for Family"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Detailed Description *
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Please describe your situation and what specific help you need..."
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                required
              />
              <p className="mt-2 text-sm text-gray-500">
                Be as specific as possible to help donors understand your needs
              </p>
            </div>

            {/* Quantity */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quantity Needed *
              </label>
              <input
                type="text"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                placeholder="e.g., 1 week supply, 5 items, 2 bags"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            {/* Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Location *
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Enter your address"
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
              <p className="mt-2 text-sm text-gray-500">
                Your exact address will only be shared after a match is confirmed
              </p>
            </div>

            {/* Submit Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl font-medium"
              >
                Submit Request
              </button>
            </div>
          </div>
        </form>

        {/* Info Cards */}
        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-medium text-blue-900 mb-1">🤝 Community Support</h4>
            <p className="text-sm text-blue-700">Your request will be shared with trusted donors nearby</p>
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
            <h4 className="font-medium text-purple-900 mb-1">🔒 Privacy Protected</h4>
            <p className="text-sm text-purple-700">Personal details are only shared after matching</p>
          </div>
        </div>
      </div>
    </div>
  );
};
