'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export default function AdminLogin() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulasi login
    setTimeout(() => {
      if (formData.username === 'alinrdn' && formData.password === 'alinrdn123') {
        document.cookie = 'admin_token=authenticated; path=/';
        router.push('/admin/dashboard');
      } else {
        setError('Invalid username or password');
      }
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#1C1C1C] flex items-center justify-center p-4 overflow-hidden">
      {/* Luxury Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/noise.png')] opacity-20 mix-blend-overlay" />
        <div className="absolute top-40 left-20 w-96 h-96 border border-[#C5A572]/20 rounded-full" />
        <div className="absolute bottom-40 right-20 w-96 h-96 border border-[#C5A572]/20 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-[#C5A572]/5 to-transparent" />
      </div>

      {/* Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#C5A57210_1px,transparent_1px),linear-gradient(to_bottom,#C5A57210_1px,transparent_1px)] bg-[size:4rem_4rem]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative w-full max-w-md z-10"
      >
        {/* Logo */}
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 260, damping: 20 }}
          className="text-center mb-8"
        >
          <div className="inline-block mb-4">
            <span className="font-serif text-4xl text-white">
              Studio
              <span className="text-[#C5A572] font-normal italic">.M</span>
            </span>
          </div>
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="font-serif text-3xl text-white mb-2"
          >
            Admin Access
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-[#E5D4B3] text-sm font-light"
          >
            Secure login to manage your content
          </motion.p>
        </motion.div>

        {/* Login Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/5 backdrop-blur-lg p-8 border border-[#C5A572]/20 shadow-2xl"
        >
          {/* Decorative Corner */}
          <div className="absolute top-0 left-0 w-12 h-12 border-t border-l border-[#C5A572] opacity-50" />
          <div className="absolute top-0 right-0 w-12 h-12 border-t border-r border-[#C5A572] opacity-50" />
          <div className="absolute bottom-0 left-0 w-12 h-12 border-b border-l border-[#C5A572] opacity-50" />
          <div className="absolute bottom-0 right-0 w-12 h-12 border-b border-r border-[#C5A572] opacity-50" />

          <form onSubmit={handleSubmit} className="space-y-6">
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 text-sm flex items-center gap-2"
                >
                  <span className="text-lg">◈</span>
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Username Field */}
            <div className="space-y-2">
              <label className="block text-xs tracking-[0.2em] uppercase text-[#E5D4B3]">
                Username
              </label>
              <div className="relative group">
                <span className="absolute left-0 top-1/2 transform -translate-y-1/2 text-[#C5A572] text-lg">
                  ◈
                </span>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className="w-full pl-8 pr-4 py-3 bg-transparent border-b border-[#C5A572]/30 focus:border-[#C5A572] outline-none text-white placeholder-[#8C8C8C] font-light transition-colors"
                  placeholder="Enter username"
                  required
                />
                <div className="absolute bottom-0 left-0 w-0 h-px bg-[#C5A572] group-focus-within:w-full transition-all duration-700" />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <label className="block text-xs tracking-[0.2em] uppercase text-[#E5D4B3]">
                Password
              </label>
              <div className="relative group">
                <span className="absolute left-0 top-1/2 transform -translate-y-1/2 text-[#C5A572] text-lg">
                  ◈
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full pl-8 pr-12 py-3 bg-transparent border-b border-[#C5A572]/30 focus:border-[#C5A572] outline-none text-white placeholder-[#8C8C8C] font-light transition-colors"
                  placeholder="Enter password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 top-1/2 transform -translate-y-1/2 text-[#C5A572] hover:text-white transition-colors"
                >
                  {showPassword ? '🔒' : '👁️'}
                </button>
                <div className="absolute bottom-0 left-0 w-0 h-px bg-[#C5A572] group-focus-within:w-full transition-all duration-700" />
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 bg-transparent border border-[#C5A572]/30 checked:bg-[#C5A572] focus:ring-0 focus:ring-offset-0" />
                <span className="text-sm text-[#E5D4B3] group-hover:text-white transition-colors">Remember me</span>
              </label>
              <a href="#" className="text-sm text-[#8C8C8C] hover:text-[#C5A572] transition-colors">
                Forgot password?
              </a>
            </div>

            {/* Login Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="relative w-full py-4 bg-[#C5A572] text-[#1C1C1C] font-light tracking-wide overflow-hidden group disabled:opacity-50"
            >
              <span className="relative z-10">
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border border-[#1C1C1C] border-t-transparent rounded-full animate-spin" />
                    Authenticating...
                  </span>
                ) : (
                  'Login to Dashboard'
                )}
              </span>
              <motion.div
                className="absolute inset-0 bg-white"
                initial={{ x: '100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.5 }}
              />
            </motion.button>

            {/* Back to Website */}
            <div className="text-center">
              <Link href="/" className="inline-flex items-center gap-2 text-sm text-[#8C8C8C] hover:text-[#C5A572] transition-colors group">
                <span className="group-hover:-translate-x-2 transition-transform">←</span>
                Back to Website
              </Link>
            </div>
          </form>

          {/* Demo Credentials */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-8 pt-6 border-t border-[#C5A572]/20 text-center"
          >
            <p className="text-xs text-[#8C8C8C]">
              Demo Credentials: <span className="text-[#C5A572]">alinrdn</span> / <span className="text-[#C5A572]">alinrdn123</span>
            </p>
          </motion.div>
        </motion.div>
      </motion.div>

      <style jsx>{`
        .bg-gradient-radial {
          background: radial-gradient(circle at center, var(--tw-gradient-from) 0%, var(--tw-gradient-to) 70%);
        }
      `}</style>
    </div>
  );
}