import React from 'react';
import { AlertCircle, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PostCard } from '../components/PostCard';
import { calculateDistance } from '../utils/helpers';

export const UrgentRequests: React.FC = () => {
  const { currentUser, posts } = useApp();

  const urgentPosts = posts
    .filter(post => 
      (post.urgency === 'critical' || post.urgency === 'high') && 
      post.status === 'pending' &&
      post.type === 'request'
    )
    .map(post => ({
      ...post,
      distance: currentUser ? calculateDistance(
        currentUser.location.lat,
        currentUser.location.lng,
        post.location.lat,
        post.location.lng
      ) : 0,
    }))
    .sort((a, b) => {
      // Sort by urgency first, then by distance
      const urgencyOrder = { critical: 0, high: 1, medium: 2, low: 3 };
      if (urgencyOrder[a.urgency] !== urgencyOrder[b.urgency]) {
        return urgencyOrder[a.urgency] - urgencyOrder[b.urgency];
      }
      return a.distance - b.distance;
    });

  const criticalCount = urgentPosts.filter(p => p.urgency === 'critical').length;
  const highCount = urgentPosts.filter(p => p.urgency === 'high').length;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
              <AlertCircle className="w-7 h-7 text-red-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Urgent Requests</h1>
              <p className="text-gray-600">People who need immediate help nearby</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Critical</span>
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              </div>
              <p className="text-2xl font-bold text-gray-900">{criticalCount}</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">High Priority</span>
                <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
              </div>
              <p className="text-2xl font-bold text-gray-900">{highCount}</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Total Urgent</span>
                <Clock className="w-4 h-4 text-gray-400" />
              </div>
              <p className="text-2xl font-bold text-gray-900">{urgentPosts.length}</p>
            </div>
            <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-xl p-4 text-white">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-red-100">Response Time</span>
                <Clock className="w-4 h-4 text-white" />
              </div>
              <p className="text-2xl font-bold">~15 min</p>
            </div>
          </div>
        </div>

        {/* Alert Banner */}
        {criticalCount > 0 && (
          <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 mb-6">
            <div className="flex items-start space-x-3">
              <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
              <div className="flex-1">
                <h3 className="font-semibold text-red-900 mb-1">
                  {criticalCount} Critical {criticalCount === 1 ? 'Request' : 'Requests'} Need Immediate Attention
                </h3>
                <p className="text-sm text-red-700">
                  These are emergency situations. If you can help, please respond as soon as possible.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Urgent Posts Grid */}
        {urgentPosts.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {urgentPosts.map((post) => (
              <div key={post.id} className="relative">
                {post.urgency === 'critical' && (
                  <div className="absolute -top-2 -right-2 z-10">
                    <div className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg animate-pulse">
                      URGENT
                    </div>
                  </div>
                )}
                <PostCard
                  post={post}
                  distance={post.distance}
                  onClick={() => {/* TODO: Open post details */}}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-10 h-10 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No Urgent Requests Right Now
            </h3>
            <p className="text-gray-600 max-w-md mx-auto">
              Great news! There are currently no critical or high priority requests in your area.
            </p>
          </div>
        )}

        {/* Info Section */}
        <div className="mt-12 bg-gradient-to-r from-blue-50 to-green-50 rounded-xl border border-gray-200 p-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">How Urgent Matching Works</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center mb-3">
                <span className="text-2xl">🚨</span>
              </div>
              <h4 className="font-medium text-gray-900 mb-1">Priority Matching</h4>
              <p className="text-sm text-gray-600">
                Critical requests are shown first to all nearby donors with instant notifications
              </p>
            </div>
            <div>
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center mb-3">
                <span className="text-2xl">⚡</span>
              </div>
              <h4 className="font-medium text-gray-900 mb-1">Fast Response</h4>
              <p className="text-sm text-gray-600">
                Our AI ensures urgent requests get matched within 15 minutes on average
              </p>
            </div>
            <div>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-3">
                <span className="text-2xl">🎯</span>
              </div>
              <h4 className="font-medium text-gray-900 mb-1">Verified Needs</h4>
              <p className="text-sm text-gray-600">
                All critical requests are verified to ensure genuine emergencies
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
