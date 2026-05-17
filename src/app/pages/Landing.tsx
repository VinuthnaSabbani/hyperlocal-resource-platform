import React from 'react';
import { Link } from 'react-router';
import { Heart, MapPin, Zap, Users, TrendingUp, Shield, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export const Landing: React.FC = () => {
  const { stats } = useApp();

  const features = [
    {
      icon: MapPin,
      title: 'Hyperlocal Matching',
      description: 'Connect with donors and recipients in your immediate area using real-time location-based matching.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Zap,
      title: 'Instant Notifications',
      description: 'Get real-time alerts when someone nearby needs help or when your donation gets matched.',
      color: 'from-green-500 to-green-600',
    },
    {
      icon: Users,
      title: 'Community Trust',
      description: 'Built-in reputation system ensures reliable connections and builds community trust.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: Shield,
      title: 'Urgency Priority',
      description: 'Critical needs get matched first with our intelligent priority system.',
      color: 'from-red-500 to-red-600',
    },
  ];

  const impactStats = [
    { label: 'Resources Shared', value: stats.resourcesShared.toLocaleString(), icon: Heart },
    { label: 'Active Users', value: stats.activeUsers.toLocaleString(), icon: Users },
    { label: 'Successful Matches', value: stats.totalMatches.toLocaleString(), icon: TrendingUp },
    { label: 'Impact Score', value: `${stats.impactScore}%`, icon: Shield },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-6">
            <Zap className="w-4 h-4" />
            <span className="text-sm font-medium">AI-Powered Community Platform</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Connect. Share.
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-green-500 bg-clip-text text-transparent">
              Impact Your Community
            </span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            The hyperlocal platform that brings donors and recipients together in real-time.
            Share resources, build trust, and create meaningful impact in your neighborhood.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link
              to="/auth"
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-medium hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg hover:shadow-xl flex items-center space-x-2 group"
            >
              <span>Get Started</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/auth"
              className="px-8 py-4 bg-white text-gray-700 rounded-xl font-medium hover:bg-gray-50 transition-all border-2 border-gray-200 hover:border-gray-300"
            >
              Sign In
            </Link>
          </div>
        </div>

        {/* Impact Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {impactStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <Icon className="w-8 h-8 text-blue-600" />
                </div>
                <p className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Features Grid */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            Our platform makes it simple to give and receive help in your community
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100 hover:shadow-xl transition-all group"
                >
                  <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Image Section */}
        <div className="mb-20 grid md:grid-cols-3 gap-6">
          <div className="relative rounded-2xl overflow-hidden shadow-xl h-64">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1761666507437-9fb5a6ef7b0a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjB2b2x1bnRlZXJzJTIwaGVscGluZyUyMHBlb3BsZXxlbnwxfHx8fDE3NzE2NzQ5MTh8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Community volunteers helping"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <p className="text-white font-semibold">Community Support</p>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-xl h-64">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1593113630400-ea4288922497?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZG9uYXRpb24lMjBjaGFyaXR5fGVufDF8fHx8MTc3MTc0MjQwNXww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Food donation"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <p className="text-white font-semibold">Resource Sharing</p>
            </div>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-xl h-64">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1761250027507-c0be614c0254?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW9wbGUlMjBoZWxwaW5nJTIwY29tbXVuaXR5fGVufDF8fHx8MTc3MTY4ODU4MXww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="People helping community"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
              <p className="text-white font-semibold">Making Impact</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-green-500 rounded-3xl p-12 text-center text-white shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of community members already making an impact
          </p>
          <Link
            to="/auth"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-white text-blue-600 rounded-xl font-medium hover:bg-gray-50 transition-all shadow-lg hover:shadow-xl group"
          >
            <span>Join CareConnect Today</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-green-500 rounded-xl flex items-center justify-center">
                <Heart className="w-6 h-6 text-white" fill="white" />
              </div>
              <span className="text-xl font-semibold text-white">CareConnect</span>
            </div>
            <p className="text-sm">© 2026 CareConnect. Building stronger communities together.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};