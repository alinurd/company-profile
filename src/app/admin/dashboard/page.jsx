'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {  
  PencilSquareIcon, 
  DocumentTextIcon,
  FolderIcon,
  ArrowTrendingUpIcon,
  UserGroupIcon,
  EyeIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

export default function AdminDashboard() {
  const router = useRouter();
  const [stats, setStats] = useState({
    totalPosts: 0,
    publishedPosts: 0,
    draftPosts: 0,
    totalCategories: 0,
    totalViews: 15420,
    totalComments: 342,
    recentPosts: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [postsRes, categoriesRes] = await Promise.all([
          fetch('/api/blog?published=all'),
          fetch('/api/categories'),
        ]);

        const postsData = await postsRes.json();
        const categoriesData = await categoriesRes.json();

        const posts = postsData.data || [];
        const published = posts.filter(p => p.attributes.published).length;
        const drafts = posts.filter(p => !p.attributes.published).length;

        setStats(prev => ({
          ...prev,
          totalPosts: posts.length,
          publishedPosts: published,
          draftPosts: drafts,
          totalCategories: categoriesData.data?.length || 0,
          recentPosts: posts.slice(0, 5),
        }));
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const handleLogout = () => {
    document.cookie = 'admin_token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT';
    router.push('/admin/login');
  };

  const StatCard = ({ title, value, icon: Icon, color, trend, trendValue }) => (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-600 mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-gray-900">{value.toLocaleString()}</h3>
          {trend && (
            <div className="flex items-center gap-1 mt-2">
              <ArrowTrendingUpIcon className={`w-4 h-4 ${trend > 0 ? 'text-green-500' : 'text-red-500'}`} />
              <span className={`text-sm font-medium ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {trend > 0 ? '+' : ''}{trendValue}%
              </span>
              <span className="text-xs text-gray-500">vs last month</span>
            </div>
          )}
        </div>
        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center text-white shadow-lg`}>
          <Icon className="w-7 h-7" />
        </div>
      </div>
    </motion.div>
  );

  const ActivityItem = ({ post }) => (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
    >
      {post.attributes.image ? (
        <img
          src={post.attributes.image}
          alt={post.attributes.title}
          className="w-16 h-16 rounded-lg object-cover"
        />
      ) : (
        <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-[#C5A572] to-[#B89A6E] flex items-center justify-center">
          <DocumentTextIcon className="w-8 h-8 text-white" />
        </div>
      )}
      <div className="flex-1">
        <h4 className="font-semibold text-gray-900 mb-1">{post.attributes.title}</h4>
        <div className="flex items-center gap-3 text-sm">
          <span className="text-gray-600 flex items-center gap-1">
            <ClockIcon className="w-4 h-4" />
            {new Date(post.attributes.createdAt).toLocaleDateString()}
          </span>
          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
            post.attributes.published
              ? 'bg-green-100 text-green-700'
              : 'bg-yellow-100 text-yellow-700'
          }`}>
            {post.attributes.published ? 'Published' : 'Draft'}
          </span>
        </div>
      </div>
      <Link
        href={`/admin/blog?id=${post.id}`}
        className="px-4 py-2 text-sm text-[#C5A572] hover:text-[#B89A6E] font-medium hover:bg-[#C5A572]/10 rounded-lg transition-colors"
      >
        Edit
      </Link>
    </motion.div>
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="w-20 h-20 border-4 border-[#C5A572]/20 border-t-[#C5A572] rounded-full animate-spin mx-auto mb-4"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-10 h-10 bg-[#C5A572] rounded-full animate-pulse"></div>
            </div>
          </div>
          <p className="text-gray-600 mt-4">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-10"
      >
        <div className="container-max py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#C5A572] to-[#B89A6E] flex items-center justify-center shadow-lg"
              >
                <span className="text-white font-bold text-xl">A</span>
              </motion.div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-[#C5A572] to-[#B89A6E] bg-clip-text text-transparent">
                  Admin Dashboard
                </h1>
                <p className="text-sm text-gray-600">Welcome back, Administrator</p>
              </div>
            </div>
            <div className="flex items-center gap-3"> 
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
                className="px-4 py-2 bg-gradient-to-r from-[#C5A572] to-[#ebc992] text-white rounded-xl hover:shadow-lg transition-all flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                <span className="hidden sm:inline">Logout</span>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      <div className="container-max py-8">
        {/* Stats Grid */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          <StatCard
            title="Total Posts"
            value={stats.totalPosts}
            icon={DocumentTextIcon}
            color="from-[#C5A572] to-[#B89A6E]"
            trend={12}
            trendValue="12.5"
          />
          <StatCard
            title="Published"
            value={stats.publishedPosts}
            icon={EyeIcon}
            color="from-green-600 to-emerald-600"
            trend={8}
            trendValue="8.2"
          />
          <StatCard
            title="Drafts"
            value={stats.draftPosts}
            icon={PencilSquareIcon}
            color="from-yellow-600 to-orange-600"
            trend={-3}
            trendValue="3.1"
          />
          <StatCard
            title="Categories"
            value={stats.totalCategories}
            icon={FolderIcon}
            color="from-blue-600 to-indigo-600"
            trend={0}
            trendValue="0"
          />
        </motion.div>

        {/* Additional Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8"
        >
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white">
                <EyeIcon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Views</p>
                <h3 className="text-2xl font-bold text-gray-900">{stats.totalViews.toLocaleString()}</h3>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 h-2 rounded-full" style={{ width: '75%' }}></div>
            </div>
            <p className="text-sm text-gray-600 mt-2">75% increase this month</p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-600 to-emerald-600 flex items-center justify-center text-white">
                <UserGroupIcon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Comments</p>
                <h3 className="text-2xl font-bold text-gray-900">{stats.totalComments.toLocaleString()}</h3>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-green-600 font-semibold">+24</span>
              <span className="text-gray-600">new comments this week</span>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          <Link href="/admin/blog?new=true">
            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-gradient-to-br from-[#B89A6E] to-[#644e2b] rounded-2xl p-6 text-white shadow-lg cursor-pointer group"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm group-hover:rotate-12 transition-transform">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-1">Create New Post</h3>
                  <p className="text-[#E5D4B3] text-sm">Start writing your next article</p>
                </div>
              </div>
            </motion.div>
          </Link>

          <Link href="/admin/blog">
            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-gradient-to-br from-[#644e2b] to-[#C5A572] rounded-2xl p-6 text-white shadow-lg cursor-pointer group"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm group-hover:rotate-12 transition-transform">
                  <DocumentTextIcon className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-1">Manage Posts</h3>
                  <p className="text-[#E5D4B3] text-sm">Edit, publish, or delete posts</p>
                </div>
              </div>
            </motion.div>
          </Link>

          <Link href="/">
            <motion.div
              whileHover={{ scale: 1.02, y: -5 }}
              className="bg-gradient-to-br from-[#C5A572] to-[#644e2b] rounded-2xl p-6 text-white shadow-lg cursor-pointer group"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm group-hover:rotate-12 transition-transform">
                  <EyeIcon className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-1">View Site</h3>
                  <p className="text-[#E5D4B3] text-sm">Check your live website</p>
                </div>
              </div>
            </motion.div>
          </Link>
        </motion.div>

        {/* Recent Activity */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
        >
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
              <Link href="/admin/blog" className="text-[#C5A572] hover:text-[#B89A6E] text-sm font-medium flex items-center gap-1">
                View All
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          <div className="p-6 space-y-4">
            {stats.recentPosts.length === 0 ? (
              <div className="text-center py-12">
                <DocumentTextIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600">No posts yet. Create your first post!</p>
              </div>
            ) : (
              stats.recentPosts.map((post, index) => (
                <ActivityItem key={post.id} post={post} />
              ))
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}