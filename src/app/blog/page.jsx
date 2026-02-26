'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [categories, setCategories] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const postsRes = await fetch('/api/blog?published=true&include=category');
        const postsData = await postsRes.json();
        setPosts(postsData.data || []);

        if (postsData.included) {
          setCategories(postsData.included);
        }
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter posts berdasarkan kategori dan pencarian
  const filteredPosts = posts.filter(post => {
    const matchesCategory = selectedCategory
      ? post.relationships?.category?.data?.id === selectedCategory
      : true;
    
    const matchesSearch = searchTerm === '' ? true :
      post.attributes.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.attributes.content.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesCategory && matchesSearch;
  });

  const handleCategoryFilter = (categoryId) => {
    setSelectedCategory(selectedCategory === categoryId ? null : categoryId);
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  return (
    <div className="bg-[#FAF9F7] overflow-hidden">
      {/* Luxury Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/noise.png')] opacity-20 mix-blend-overlay" />
        <div className="absolute top-40 right-20 w-96 h-96 border border-[#C5A572]/20 rounded-full" />
        <div className="absolute bottom-40 left-20 w-96 h-96 border border-[#C5A572]/20 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-[#C5A572]/5 to-transparent" />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center bg-[#1C1C1C] overflow-hidden">
        {/* Animated Grid Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#C5A57220_1px,transparent_1px),linear-gradient(to_bottom,#C5A57220_1px,transparent_1px)] bg-[size:4rem_4rem]" />
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#C5A572]/10 to-transparent" />
        </div>

        {/* Decorative Circles */}
        <div className="absolute top-20 left-20 w-64 h-64 border border-[#C5A572]/20 rounded-full animate-spin-slow" />
        <div className="absolute bottom-20 right-20 w-96 h-96 border border-[#C5A572]/20 rounded-full animate-spin-slow" />

        <div className="container-max relative z-10 py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-flex items-center gap-2 text-[#C5A572] text-xs tracking-[0.3em] uppercase mb-6 border-b border-[#C5A572] pb-2">
              Our Journal
            </span>
            <h1 className="font-serif text-5xl md:text-7xl text-white mb-6">
              Insights &
              <span className="block text-[#C5A572] font-light italic mt-2">Perspectives</span>
            </h1>
            <p className="text-[#E5D4B3] text-lg leading-relaxed font-light">
              Discover stories, insights, and expert advice from our team of creative professionals.
            </p>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-[#C5A572] to-transparent" />
        </motion.div>
      </section>

      {/* Blog Section */}
      <section className="py-32">
        <div className="container-max">
          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto mb-16"
          >
            <div className="relative group">
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-8 py-5 pl-16 bg-white border-2 border-[#E5D4B3] focus:border-[#C5A572] outline-none transition-colors text-[#1C1C1C] font-light text-lg"
              />
              <span className="absolute left-6 top-1/2 transform -translate-y-1/2 text-2xl text-[#C5A572]">
                ◈
              </span>
              <div className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#C5A572] group-focus-within:w-full transition-all duration-700" />
            </div>
          </motion.div>

          {/* Category Filter - Enhanced Design */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-20"
          >
            <div className="flex flex-col items-center">
              {/* Decorative Title */}
              <div className="flex items-center gap-4 mb-10">
                <span className="w-12 h-px bg-[#C5A572]/30" />
                <span className="text-[#C5A572] text-xs tracking-[0.3em] uppercase">Browse by Topic</span>
                <span className="w-12 h-px bg-[#C5A572]/30" />
              </div>

              {/* Category Chips with Luxury Design */}
              <div className="flex flex-wrap gap-4 justify-center">
                {/* All Posts Chip */}
                <motion.button
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedCategory(null)}
                  className="relative group"
                >
                  <div className={`relative px-8 py-4 overflow-hidden transition-all duration-500 ${
                    selectedCategory === null
                      ? 'bg-[#C5A572] text-white shadow-lg shadow-[#C5A572]/20'
                      : 'bg-white text-[#5C5C5C] hover:text-[#1C1C1C] shadow-md hover:shadow-xl'
                  }`}>
                    {/* Decorative Corner */}
                    <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#C5A572] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#C5A572] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {/* Background Pattern */}
                    <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(197,165,114,0.1)_50%,transparent_75%)] bg-[length:250%_250%] group-hover:animate-shimmer" />
                    
                    <span className="relative z-10 text-sm tracking-wide font-light flex items-center gap-3">
                      <span className="text-lg">◈</span>
                      All Posts
                      <span className="text-xs opacity-60">({posts.length})</span>
                    </span>
                  </div>
                </motion.button>
                
                {/* Category Chips */}
                {categories.map(cat => {
                  const postCount = posts.filter(
                    post => post.relationships?.category?.data?.id === cat.id
                  ).length;
                  
                  return (
                    <motion.button
                      key={cat.id}
                      whileHover={{ y: -3, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleCategoryFilter(cat.id)}
                      className="relative group"
                    >
                      <div className={`relative px-8 py-4 overflow-hidden transition-all duration-500 ${
                        selectedCategory === cat.id
                          ? 'bg-[#C5A572] text-white shadow-lg shadow-[#C5A572]/20'
                          : 'bg-white text-[#5C5C5C] hover:text-[#1C1C1C] shadow-md hover:shadow-xl'
                      }`}>
                        {/* Decorative Corner */}
                        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#C5A572] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#C5A572] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        
                        {/* Background Pattern */}
                        <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(197,165,114,0.1)_50%,transparent_75%)] bg-[length:250%_250%] group-hover:animate-shimmer" />
                        
                        <span className="relative z-10 text-sm tracking-wide font-light flex items-center gap-3">
                          <span className="text-lg">◈</span>
                          {cat.attributes.name}
                          <span className="text-xs opacity-60">({postCount})</span>
                        </span>
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* Active Filter Indicator */}
              {selectedCategory && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-8 flex items-center gap-3"
                >
                  <span className="text-sm text-[#8C8C8C]">Active filter:</span>
                  <span className="text-sm text-[#C5A572] font-medium">
                    {categories.find(c => c.id === selectedCategory)?.attributes.name}
                  </span>
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className="text-xs text-[#8C8C8C] hover:text-[#C5A572] transition-colors underline underline-offset-2"
                  >
                    Clear filter
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Results Count */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mb-12 text-center"
          >
            <p className="text-[#8C8C8C] text-sm font-light">
              Showing <span className="text-[#C5A572] font-medium">{filteredPosts.length}</span> articles
              {searchTerm && <span> for "<span className="text-[#C5A572]">"{searchTerm}"</span>"</span>}
            </p>
          </motion.div>

          {/* Posts Grid */}
          {loading ? (
            <div className="flex justify-center items-center py-40">
              <div className="relative">
                <div className="w-20 h-20 border-2 border-[#C5A572] border-t-transparent rounded-full animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl text-[#C5A572] font-serif">◈</span>
                </div>
              </div>
            </div>
          ) : filteredPosts.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-40"
            >
              <span className="text-7xl text-[#C5A572] mb-6 block font-serif opacity-30">◈</span>
              <h3 className="font-serif text-3xl text-[#1C1C1C] mb-3">No articles found</h3>
              <p className="text-[#5C5C5C] font-light mb-8">Try adjusting your search or filter criteria</p>
              <button
                onClick={() => {
                  setSelectedCategory(null);
                  setSearchTerm('');
                }}
                className="text-[#C5A572] hover:text-[#1C1C1C] transition-colors underline underline-offset-4"
              >
                Clear all filters
              </button>
            </motion.div>
          ) : (
            <motion.div
              variants={staggerContainer}
              initial="initial"
              animate="animate"
              key={selectedCategory} // Force re-render when category changes
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              <AnimatePresence mode="wait">
                {filteredPosts.map((post, index) => (
                  <motion.div
                    key={post.id}
                    variants={fadeInUp}
                    layout
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -8 }}
                    className="group"
                  >
                    <Link href={`/blog/${post.attributes.slug}`}>
                      <div className="relative bg-white shadow-xl hover:shadow-2xl transition-all duration-700 h-full flex flex-col">
                        {/* Decorative Borders */}
                        <div className="absolute top-0 left-0 w-0 h-px bg-[#C5A572] group-hover:w-full transition-all duration-700 delay-100" />
                        <div className="absolute bottom-0 right-0 w-0 h-px bg-[#C5A572] group-hover:w-full transition-all duration-700 delay-100" />
                        <div className="absolute top-0 left-0 w-px h-0 bg-[#C5A572] group-hover:h-full transition-all duration-700 delay-200" />
                        <div className="absolute bottom-0 right-0 w-px h-0 bg-[#C5A572] group-hover:h-full transition-all duration-700 delay-200" />
                        
                        {/* Image Container */}
                        <div className="relative h-64 overflow-hidden">
                          {post.attributes.image ? (
                            <img
                              src={post.attributes.image}
                              alt={post.attributes.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-[#1C1C1C] to-[#2C2C2C] flex items-center justify-center">
                              <span className="text-6xl text-[#C5A572] opacity-30">✦</span>
                            </div>
                          )}
                          
                          {/* Category Badge */}
                          {post.relationships?.category && (
                            <div className="absolute top-6 left-6">
                              <span className="px-4 py-2 bg-white/90 backdrop-blur-sm text-xs tracking-wide text-[#1C1C1C] border border-[#C5A572]/30">
                                {categories.find(c => c.id === post.relationships.category.data.id)?.attributes.name}
                              </span>
                            </div>
                          )}
                          
                          {/* Overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                        </div>

                        {/* Content */}
                        <div className="p-8 flex-1 flex flex-col">
                          {/* Date */}
                          <div className="flex items-center text-sm text-[#8C8C8C] mb-4">
                            <span className="text-[#C5A572] mr-2">◈</span>
                            {new Date(post.attributes.createdAt).toLocaleDateString('en-US', {
                              month: 'long',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </div>

                          {/* Title */}
                          <h3 className="font-serif text-2xl text-[#1C1C1C] mb-4 group-hover:text-[#C5A572] transition-colors line-clamp-2">
                            {post.attributes.title}
                          </h3>

                          {/* Excerpt */}
                          <p className="text-[#5C5C5C] text-sm font-light leading-relaxed mb-6 line-clamp-3 flex-1">
                            {post.attributes.content.substring(0, 150)}...
                          </p>

                          {/* Read More */}
                          <div className="flex items-center text-[#C5A572] font-light group-hover:gap-4 transition-all">
                            <span className="text-sm tracking-wide">Read Article</span>
                            <span className="text-xl group-hover:translate-x-2 transition-transform">→</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-32 bg-white">
        <div className="container-max max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#C5A572] text-xs tracking-[0.3em] uppercase mb-4 block">
              Stay Updated
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1C1C1C] mb-6">
              Subscribe to
              <span className="block text-[#C5A572] font-light italic mt-2">our newsletter</span>
            </h2>
            <div className="w-24 h-px bg-[#C5A572] mx-auto mb-8" />
            <p className="text-[#5C5C5C] font-light mb-12 max-w-xl mx-auto">
              Get the latest insights and stories delivered straight to your inbox.
            </p>

            <div className="relative max-w-md mx-auto group">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-8 py-5 pr-32 bg-[#FAF9F7] border-2 border-[#E5D4B3] focus:border-[#C5A572] outline-none transition-colors text-[#1C1C1C] font-light"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 px-8 py-3 bg-[#1C1C1C] text-white font-light tracking-wide overflow-hidden group/btn"
              >
                <span className="relative z-10">Subscribe</span>
                <motion.div
                  className="absolute inset-0 bg-[#C5A572]"
                  initial={{ x: '100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.5 }}
                />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      <style jsx>{`
        .bg-gradient-radial {
          background: radial-gradient(circle at center, var(--tw-gradient-from) 0%, var(--tw-gradient-to) 70%);
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 60s linear infinite;
        }
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        .animate-shimmer {
          animation: shimmer 3s infinite;
        }
      `}</style>
    </div>
  );
}