import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Upload, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ResourceCategory, UrgencyLevel } from '../types';
import { generateId } from '../utils/helpers';

export const PostDonation: React.FC = () => {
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
      type: 'donation' as const,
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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Post a Donation 🎁</h1>
          <p className="text-gray-600">
            Share your resources with people in need nearby
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <div className="space-y-6">
            {/* Category */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Resource Category *
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as ResourceCategory })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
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

            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Title *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g., Fresh Groceries Available"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe the items you're donating..."
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
                required
              />
            </div>

            {/* Quantity */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Quantity/Amount *
              </label>
              <input
                type="text"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                placeholder="e.g., 10 bags, 5 items, 1 box"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                required
              />
            </div>

            {/* Urgency */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Availability/Urgency
              </label>
              <select
                value={formData.urgency}
                onChange={(e) => setFormData({ ...formData, urgency: e.target.value as UrgencyLevel })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="low">Available - No Rush</option>
                <option value="medium">Available - Moderate Priority</option>
                <option value="high">Available Today - Pick Up Soon</option>
              </select>
            </div>

            {/* Pickup Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pickup Location *
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Enter pickup address"
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  required
                />
              </div>
              <p className="mt-2 text-sm text-gray-500">
                Your exact address will only be shared after a match is confirmed
              </p>
            </div>

            {/* Upload Images (Mock) */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Add Photos (Optional)
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-green-500 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-600">Click to upload or drag and drop</p>
                <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 10MB</p>
              </div>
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
                className="flex-1 px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg hover:from-green-600 hover:to-green-700 transition-all shadow-lg hover:shadow-xl font-medium"
              >
                Post Donation
              </button>
            </div>
          </div>
        </form>

        {/* Info Cards */}
        <div className="grid md:grid-cols-2 gap-4 mt-6">
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <h4 className="font-medium text-green-900 mb-1">✅ You'll be matched automatically</h4>
            <p className="text-sm text-green-700">Our AI will find nearby people who need your donation</p>
          </div>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-medium text-blue-900 mb-1">🔔 Get instant notifications</h4>
            <p className="text-sm text-blue-700">Receive alerts when someone expresses interest</p>
          </div>
        </div>
      </div>
    </div>
  );
};
