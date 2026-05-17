import React from 'react';
import { MapPin, Award, TrendingUp, Calendar, Edit } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatTimeAgo } from '../utils/helpers';

export const Profile: React.FC = () => {
  const { currentUser, posts, matches } = useApp();

  if (!currentUser) return null;

  const userPosts = posts.filter(p => p.userId === currentUser.id);
  const userDonations = userPosts.filter(p => p.type === 'donation');
  const userRequests = userPosts.filter(p => p.type === 'request');
  const completedMatches = matches.filter(
    m => (m.donorId === currentUser.id || m.recipientId === currentUser.id) && m.status === 'completed'
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Profile Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
            <div className="flex items-center space-x-6 mb-6 md:mb-0">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-green-400 rounded-full flex items-center justify-center text-white text-4xl font-medium">
                {currentUser.name.charAt(0)}
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 mb-2">{currentUser.name}</h1>
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium capitalize">
                    {currentUser.role}
                  </span>
                  <div className="flex items-center space-x-1 text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{currentUser.location.address}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-1 text-gray-500 text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>Joined {new Date(currentUser.joinedDate).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
            <button className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-all flex items-center space-x-2">
              <Edit className="w-5 h-5" />
              <span>Edit Profile</span>
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-3">
              <Award className="w-8 h-8 text-yellow-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{currentUser.trustScore}</p>
            <p className="text-sm text-gray-600">Trust Score</p>
            <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-yellow-400 to-yellow-500 h-2 rounded-full"
                style={{ width: `${currentUser.trustScore}%` }}
              />
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-sm p-6 text-white">
            <div className="flex items-center justify-between mb-3">
              <TrendingUp className="w-8 h-8" />
            </div>
            <p className="text-3xl font-bold mb-1">{currentUser.donationsCompleted}</p>
            <p className="text-sm text-green-100">Donations Made</p>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-sm p-6 text-white">
            <div className="flex items-center justify-between mb-3">
              <TrendingUp className="w-8 h-8" />
            </div>
            <p className="text-3xl font-bold mb-1">{currentUser.requestsCompleted}</p>
            <p className="text-sm text-blue-100">Help Received</p>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-sm p-6 text-white">
            <div className="flex items-center justify-between mb-3">
              <Award className="w-8 h-8" />
            </div>
            <p className="text-3xl font-bold mb-1">{completedMatches.length}</p>
            <p className="text-sm text-purple-100">Total Matches</p>
          </div>
        </div>

        {/* Activity Sections */}
        <div className="grid lg:grid-cols-2 gap-6">
          {/* My Donations */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">My Donations</h2>
            <div className="space-y-3">
              {userDonations.slice(0, 5).map((post) => (
                <div key={post.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-lg">{post.category === 'food' ? '🍽️' : post.category === 'clothes' ? '👕' : '📦'}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-gray-900 truncate">{post.title}</h4>
                    <p className="text-sm text-gray-600">
                      <span className={`inline-block px-2 py-0.5 rounded text-xs ${
                        post.status === 'completed' ? 'bg-green-100 text-green-700' :
                        post.status === 'matched' ? 'bg-blue-100 text-blue-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {post.status}
                      </span>
                      <span className="ml-2 text-gray-500">{formatTimeAgo(post.createdAt)}</span>
                    </p>
                  </div>
                </div>
              ))}
              {userDonations.length === 0 && (
                <p className="text-gray-500 text-center py-8">No donations yet</p>
              )}
            </div>
          </div>

          {/* My Requests */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">My Requests</h2>
            <div className="space-y-3">
              {userRequests.slice(0, 5).map((post) => (
                <div key={post.id} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <span className="text-lg">{post.category === 'food' ? '🍽️' : post.category === 'clothes' ? '👕' : '📦'}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-gray-900 truncate">{post.title}</h4>
                    <p className="text-sm text-gray-600">
                      <span className={`inline-block px-2 py-0.5 rounded text-xs ${
                        post.status === 'completed' ? 'bg-green-100 text-green-700' :
                        post.status === 'matched' ? 'bg-blue-100 text-blue-700' :
                        'bg-yellow-100 text-yellow-700'
                      }`}>
                        {post.status}
                      </span>
                      <span className="ml-2 text-gray-500">{formatTimeAgo(post.createdAt)}</span>
                    </p>
                  </div>
                </div>
              ))}
              {userRequests.length === 0 && (
                <p className="text-gray-500 text-center py-8">No requests yet</p>
              )}
            </div>
          </div>
        </div>

        {/* Badges/Achievements */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mt-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Achievements</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg border border-yellow-200">
              <div className="text-4xl mb-2">🌟</div>
              <p className="font-medium text-gray-900">Early Adopter</p>
              <p className="text-xs text-gray-600 mt-1">Joined in the first month</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-lg border border-green-200">
              <div className="text-4xl mb-2">🤝</div>
              <p className="font-medium text-gray-900">Community Hero</p>
              <p className="text-xs text-gray-600 mt-1">10+ successful matches</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
              <div className="text-4xl mb-2">⚡</div>
              <p className="font-medium text-gray-900">Quick Responder</p>
              <p className="text-xs text-gray-600 mt-1">Average response under 10 min</p>
            </div>
            <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg border border-purple-200">
              <div className="text-4xl mb-2">🏆</div>
              <p className="font-medium text-gray-900">Trusted Member</p>
              <p className="text-xs text-gray-600 mt-1">Trust score above 90</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
