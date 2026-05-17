import React, { useState, useMemo } from 'react';
import { Link } from 'react-router';
import { Filter, Plus, Search, Map as MapIcon, List } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PostCard } from '../components/PostCard';
import { ResourceCategory, UrgencyLevel } from '../types';
import { calculateDistance, sortPostsByUrgency } from '../utils/helpers';

export const Dashboard: React.FC = () => {
  const { currentUser, posts } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<ResourceCategory | 'all'>('all');
  const [urgencyFilter, setUrgencyFilter] = useState<UrgencyLevel | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | 'donation' | 'request'>('all');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  const filteredPosts = useMemo(() => {
    let filtered = posts.filter(post => post.status === 'pending');

    if (searchQuery) {
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (categoryFilter !== 'all') {
      filtered = filtered.filter(post => post.category === categoryFilter);
    }

    if (urgencyFilter !== 'all') {
      filtered = filtered.filter(post => post.urgency === urgencyFilter);
    }

    if (typeFilter !== 'all') {
      filtered = filtered.filter(post => post.type === typeFilter);
    }

    return sortPostsByUrgency(filtered);
  }, [posts, searchQuery, categoryFilter, urgencyFilter, typeFilter]);

  const nearbyPosts = useMemo(() => {
    if (!currentUser) return filteredPosts;
    
    return filteredPosts.map(post => ({
      ...post,
      distance: calculateDistance(
        currentUser.location.lat,
        currentUser.location.lng,
        post.location.lat,
        post.location.lng
      ),
    })).sort((a, b) => a.distance - b.distance);
  }, [filteredPosts, currentUser]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {currentUser?.name}! 👋
          </h1>
          <p className="text-gray-600">
            Discover nearby resources and help your community
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <Link
            to="/post-donation"
            className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl p-6 hover:from-green-600 hover:to-green-700 transition-all shadow-lg hover:shadow-xl group"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold mb-1">Post a Donation</h3>
                <p className="text-green-100 text-sm">Share resources with your community</p>
              </div>
              <Plus className="w-8 h-8 group-hover:scale-110 transition-transform" />
            </div>
          </Link>
          <Link
            to="/request-help"
            className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl p-6 hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl group"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold mb-1">Request Help</h3>
                <p className="text-blue-100 text-sm">Get support from nearby donors</p>
              </div>
              <Plus className="w-8 h-8 group-hover:scale-110 transition-transform" />
            </div>
          </Link>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search posts..."
                  className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-3">
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as any)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Types</option>
                <option value="donation">Donations</option>
                <option value="request">Requests</option>
              </select>

              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value as any)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Categories</option>
                <option value="food">Food</option>
                <option value="clothes">Clothes</option>
                <option value="books">Books</option>
                <option value="medical">Medical</option>
                <option value="shelter">Shelter</option>
                <option value="other">Other</option>
              </select>

              <select
                value={urgencyFilter}
                onChange={(e) => setUrgencyFilter(e.target.value as any)}
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Urgency</option>
                <option value="critical">Critical</option>
                <option value="high">High</option>
                <option value="medium">Medium</option>
                <option value="low">Low</option>
              </select>

              <div className="flex bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('list')}
                  className={`px-4 py-2 rounded-lg transition-all ${
                    viewMode === 'list' ? 'bg-white shadow-sm' : 'text-gray-600'
                  }`}
                >
                  <List className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('map')}
                  className={`px-4 py-2 rounded-lg transition-all ${
                    viewMode === 'map' ? 'bg-white shadow-sm' : 'text-gray-600'
                  }`}
                >
                  <MapIcon className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-gray-600">
            Found <span className="font-semibold text-gray-900">{nearbyPosts.length}</span> nearby posts
          </p>
          <Link to="/urgent" className="text-red-600 hover:text-red-700 font-medium text-sm flex items-center space-x-1">
            <span>View Urgent Requests</span>
            <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs">
              {posts.filter(p => p.urgency === 'critical' && p.status === 'pending').length}
            </span>
          </Link>
        </div>

        {/* Posts Grid/Map */}
        {viewMode === 'list' ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {nearbyPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                distance={post.distance}
                onClick={() => {/* TODO: Open post details modal */}}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            {/* Mock Map View */}
            <div className="relative h-[600px] bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center">
              <div className="text-center">
                <MapIcon className="w-16 h-16 text-blue-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Map View</h3>
                <p className="text-gray-600 max-w-md">
                  Interactive map showing nearby posts with real-time location markers
                </p>
              </div>
              {/* Map markers would be rendered here in a real implementation */}
              {nearbyPosts.slice(0, 5).map((post, index) => (
                <div
                  key={post.id}
                  className="absolute bg-white rounded-lg shadow-lg p-3 border-2 border-blue-500 max-w-xs"
                  style={{
                    left: `${20 + index * 15}%`,
                    top: `${30 + index * 10}%`,
                  }}
                >
                  <div className="flex items-start space-x-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-400 to-green-400 rounded-full flex items-center justify-center text-white text-sm font-medium">
                      {post.userName.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm text-gray-900 truncate">{post.title}</p>
                      <p className="text-xs text-gray-500">{post.distance} km away</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {nearbyPosts.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Filter className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No posts found</h3>
            <p className="text-gray-600">Try adjusting your filters or search criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};
