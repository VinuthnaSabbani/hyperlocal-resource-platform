import React from 'react';
import { Users, TrendingUp, Heart, Activity, AlertCircle, CheckCircle } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useApp } from '../context/AppContext';

export const AdminDashboard: React.FC = () => {
  const { stats, posts, matches } = useApp();

  // Analytics data
  const weeklyData = [
    { day: 'Mon', donations: 24, requests: 18, matches: 15 },
    { day: 'Tue', donations: 32, requests: 25, matches: 22 },
    { day: 'Wed', donations: 28, requests: 22, matches: 19 },
    { day: 'Thu', donations: 35, requests: 30, matches: 26 },
    { day: 'Fri', donations: 40, requests: 35, matches: 31 },
    { day: 'Sat', donations: 45, requests: 38, matches: 35 },
    { day: 'Sun', donations: 38, requests: 32, matches: 28 },
  ];

  const categoryData = [
    { name: 'Food', value: posts.filter(p => p.category === 'food').length, color: '#10b981' },
    { name: 'Clothes', value: posts.filter(p => p.category === 'clothes').length, color: '#3b82f6' },
    { name: 'Medical', value: posts.filter(p => p.category === 'medical').length, color: '#ef4444' },
    { name: 'Books', value: posts.filter(p => p.category === 'books').length, color: '#8b5cf6' },
    { name: 'Other', value: posts.filter(p => p.category === 'other' || p.category === 'shelter').length, color: '#f59e0b' },
  ];

  const urgencyData = [
    { name: 'Critical', value: posts.filter(p => p.urgency === 'critical').length },
    { name: 'High', value: posts.filter(p => p.urgency === 'high').length },
    { name: 'Medium', value: posts.filter(p => p.urgency === 'medium').length },
    { name: 'Low', value: posts.filter(p => p.urgency === 'low').length },
  ];

  const pendingPosts = posts.filter(p => p.status === 'pending').length;
  const completedPosts = posts.filter(p => p.status === 'completed').length;
  const matchRate = posts.length > 0 ? Math.round((completedPosts / posts.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard 📊</h1>
          <p className="text-gray-600">Platform analytics and insights</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <span className="text-green-600 text-sm font-medium">+12%</span>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{stats.activeUsers.toLocaleString()}</p>
            <p className="text-sm text-gray-600">Active Users</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Heart className="w-6 h-6 text-green-600" />
              </div>
              <span className="text-green-600 text-sm font-medium">+8%</span>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{stats.resourcesShared.toLocaleString()}</p>
            <p className="text-sm text-gray-600">Resources Shared</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <span className="text-green-600 text-sm font-medium">+15%</span>
            </div>
            <p className="text-3xl font-bold text-gray-900 mb-1">{stats.totalMatches.toLocaleString()}</p>
            <p className="text-sm text-gray-600">Successful Matches</p>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-green-500 rounded-xl shadow-sm p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-3xl font-bold mb-1">{stats.impactScore}%</p>
            <p className="text-sm text-blue-100">Impact Score</p>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Weekly Activity */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Activity</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="donations" stroke="#10b981" strokeWidth={2} name="Donations" />
                <Line type="monotone" dataKey="requests" stroke="#3b82f6" strokeWidth={2} name="Requests" />
                <Line type="monotone" dataKey="matches" stroke="#8b5cf6" strokeWidth={2} name="Matches" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Category Distribution */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Category Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Urgency Analysis & Stats */}
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* Urgency Distribution */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Urgency Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={urgencyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip />
                <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                <div className="flex items-center space-x-2">
                  <AlertCircle className="w-5 h-5 text-yellow-600" />
                  <span className="text-sm font-medium text-gray-900">Pending</span>
                </div>
                <span className="text-lg font-bold text-gray-900">{pendingPosts}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium text-gray-900">Completed</span>
                </div>
                <span className="text-lg font-bold text-gray-900">{completedPosts}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  <span className="text-sm font-medium text-gray-900">Match Rate</span>
                </div>
                <span className="text-lg font-bold text-gray-900">{matchRate}%</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Activity className="w-5 h-5 text-purple-600" />
                  <span className="text-sm font-medium text-gray-900">Avg Response</span>
                </div>
                <span className="text-lg font-bold text-gray-900">15m</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {posts.slice(0, 8).map((post) => (
              <div key={post.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    post.type === 'donation' ? 'bg-green-100' : 'bg-blue-100'
                  }`}>
                    <span className="text-lg">
                      {post.category === 'food' ? '🍽️' : 
                       post.category === 'clothes' ? '👕' : 
                       post.category === 'medical' ? '🏥' : 
                       post.category === 'books' ? '📚' : '📦'}
                    </span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">{post.title}</h4>
                    <p className="text-sm text-gray-600">{post.userName} • {post.type}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    post.urgency === 'critical' ? 'bg-red-100 text-red-700' :
                    post.urgency === 'high' ? 'bg-orange-100 text-orange-700' :
                    post.urgency === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {post.urgency}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    post.status === 'completed' ? 'bg-green-100 text-green-700' :
                    post.status === 'matched' ? 'bg-blue-100 text-blue-700' :
                    'bg-yellow-100 text-yellow-700'
                  }`}>
                    {post.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
