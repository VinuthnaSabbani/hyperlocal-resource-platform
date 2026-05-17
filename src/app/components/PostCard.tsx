import React from 'react';
import { MapPin, Clock, Package } from 'lucide-react';
import { Post } from '../types';
import { getUrgencyBadgeColor, getCategoryIcon, formatTimeAgo, getStatusColor } from '../utils/helpers';

interface PostCardProps {
  post: Post;
  distance?: number;
  onClick?: () => void;
}

export const PostCard: React.FC<PostCardProps> = ({ post, distance, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-all cursor-pointer group"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-green-400 rounded-full flex items-center justify-center text-white font-medium">
            {post.userName.charAt(0)}
          </div>
          <div>
            <h3 className="font-medium text-gray-900">{post.userName}</h3>
            <p className="text-sm text-gray-500">{formatTimeAgo(post.createdAt)}</p>
          </div>
        </div>
        <div className="flex flex-col items-end space-y-2">
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getUrgencyBadgeColor(post.urgency)}`}>
            {post.urgency.toUpperCase()}
          </span>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(post.status)}`}>
            {post.status}
          </span>
        </div>
      </div>

      <div className="mb-3">
        <div className="flex items-center space-x-2 mb-2">
          <span className="text-2xl">{getCategoryIcon(post.category)}</span>
          <h4 className="font-semibold text-gray-900 text-lg">{post.title}</h4>
        </div>
        <p className="text-gray-600 text-sm line-clamp-2">{post.description}</p>
      </div>

      <div className="flex items-center justify-between text-sm text-gray-500 pt-3 border-t border-gray-100">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <Package className="w-4 h-4" />
            <span>{post.quantity}</span>
          </div>
          <div className="flex items-center space-x-1">
            <MapPin className="w-4 h-4" />
            <span>{distance ? `${distance} km away` : 'Nearby'}</span>
          </div>
        </div>
        <div className={`px-3 py-1 rounded-lg text-xs font-medium ${
          post.type === 'donation' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
        }`}>
          {post.type === 'donation' ? '🎁 Donation' : '🙏 Request'}
        </div>
      </div>
    </div>
  );
};
