'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';

export default function BlogDetail() {
  const params = useParams();
  const slug = params.slug;
  const [post, setPost] = useState(null);
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [relatedPosts, setRelatedPosts] = useState([]);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await fetch(`/api/blog?published=true&include=category`);
        const data = await res.json();
        
        const foundPost = data.data?.find(p => p.attributes.slug === slug);
        if (foundPost) {
          setPost(foundPost);

          if (foundPost.relationships?.category && data.included) {
            const cat = data.included.find(
              c => c.id === foundPost.relationships.category.data.id
            );
            setCategory(cat);

            const related = data.data
              ?.filter(
                p => p.id !== foundPost.id &&
                p.relationships?.category?.data?.id === foundPost.relationships.category.data.id
              )
              .slice(0, 3);
            setRelatedPosts(related || []);
          }
        }
      } catch (error) {
        console.error('Error fetching post:', error);
      } finally {
        setLoading(false);
      }
    };

    if (slug) {
      fetchPost();
    }
  }, [slug]);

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

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAF9F7]">
        <div className="relative">
          <div className="w-20 h-20 border-2 border-[#C5A572] border-t-transparent rounded-full animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-2xl text-[#C5A572] font-serif">◈</span>
          </div>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FAF9F7]">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="text-center"
        >
          <span className="text-8xl text-[#C5A572] mb-6 block font-serif opacity-30">◈</span>
          <h1 className="font-serif text-5xl text-[#1C1C1C] mb-4">Article Not Found</h1>
          <p className="text-[#5C5C5C] mb-8 text-lg font-light">The article you're looking for doesn't exist or has been moved.</p>
          <Link href="/blog" className="group relative inline-flex items-center px-10 py-5 bg-[#1C1C1C] text-white font-light tracking-wide overflow-hidden">
            <span className="relative z-10 flex items-center gap-2">
              <span>←</span>
              Back to Blog
            </span>
            <motion.div
              className="absolute inset-0 bg-[#C5A572]"
              initial={{ x: '100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.5 }}
            />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF9F7] overflow-hidden">
      {/* Luxury Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/noise.png')] opacity-20 mix-blend-overlay" />
        <div className="absolute top-40 left-20 w-96 h-96 border border-[#C5A572]/20 rounded-full" />
        <div className="absolute bottom-40 right-20 w-96 h-96 border border-[#C5A572]/20 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-[#C5A572]/5 to-transparent" />
      </div>

      {/* Hero Section */}
      <div className="relative min-h-[80vh] flex items-end bg-[#1C1C1C] overflow-hidden">
        {/* Background Image or Gradient */}
        {post.attributes.image ? (
          <>
            <img
              src={post.attributes.image}
              alt={post.attributes.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-[#1C1C1C]/80 to-transparent" />
          </>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#1C1C1C] to-[#2C2C2C]">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#C5A57220_1px,transparent_1px),linear-gradient(to_bottom,#C5A57220_1px,transparent_1px)] bg-[size:4rem_4rem]" />
          </div>
        )}

        {/* Decorative Elements */}
        <div className="absolute top-20 right-20 w-64 h-64 border border-[#C5A572]/20 rounded-full animate-spin-slow" />
        <div className="absolute bottom-20 left-20 w-96 h-96 border border-[#C5A572]/20 rounded-full animate-spin-slow" />
        
        {/* Floating Icons */}
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
          className="absolute top-40 left-40 text-4xl text-[#C5A572]/20 font-serif"
        >
          ✦
        </motion.div>
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 7, repeat: Infinity, delay: 1 }}
          className="absolute bottom-40 right-40 text-4xl text-[#C5A572]/20 font-serif"
        >
          ◈
        </motion.div>

        {/* Content Overlay */}
        <div className="container-max relative z-10 pb-32">
          <motion.div
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            className="max-w-4xl"
          >
            {/* Breadcrumb */}
            <div className="flex items-center gap-3 text-sm mb-8">
              <Link href="/" className="text-[#E5D4B3] hover:text-[#C5A572] transition-colors">
                Home
              </Link>
              <span className="text-[#C5A572]">/</span>
              <Link href="/blog" className="text-[#E5D4B3] hover:text-[#C5A572] transition-colors">
                Blog
              </Link>
              <span className="text-[#C5A572]">/</span>
              <span className="text-[#C5A572]">{category?.attributes.name}</span>
            </div>

            {/* Category */}
            {category && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-3 mb-6"
              >
                <span className="w-8 h-px bg-[#C5A572]" />
                <span className="text-[#C5A572] text-xs tracking-[0.3em] uppercase">
                  {category.attributes.name}
                </span>
              </motion.div>
            )}
            
            {/* Title */}
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-white mb-8 leading-tight">
              {post.attributes.title}
            </h1>
            
            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#C5A572] to-[#E5D4B3] flex items-center justify-center">
                  <span className="text-white text-sm">JD</span>
                </div>
                <div>
                  <p className="text-white text-sm font-light">Written by</p>
                  <p className="text-[#C5A572] text-sm">Admin</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6 text-[#E5D4B3]">
                <div className="flex items-center gap-2">
                  <span className="text-[#C5A572] text-lg">◈</span>
                  <span className="text-sm font-light">
                    {new Date(post.attributes.createdAt).toLocaleDateString('en-US', {
                      month: 'long',
                      day: 'numeric',
                      year: 'numeric'
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#C5A572] text-lg">◈</span>
                  <span className="text-sm font-light">{Math.ceil(post.attributes.content.length / 200)} min read</span>
                </div>
              </div>
            </div>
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
      </div>

      {/* Article Content */}
      <article className="py-32">
        <div className="container-max max-w-4xl">
          {/* Content with Dropcap */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="prose prose-lg max-w-none"
          >
            {post.attributes.content.split('\n').map((paragraph, idx) => (
              paragraph.trim() && (
                <motion.p
                  key={idx}
                  variants={fadeInUp}
                  className={`text-[#5C5C5C] leading-relaxed mb-8 text-lg font-light ${
                    idx === 0 ? 'first-letter:text-7xl first-letter:font-serif first-letter:text-[#C5A572] first-letter:float-left first-letter:mr-4 first-letter:mt-2' : ''
                  }`}
                >
                  {paragraph}
                </motion.p>
              )
            ))}
          </motion.div>

          {/* Tags Section */}
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="flex flex-wrap items-center gap-4 py-12 border-y border-[#E5D4B3] my-16"
          >
            <span className="text-[#1C1C1C] text-sm tracking-wide flex items-center gap-2">
              <span className="text-[#C5A572]">◈</span>
              Tags:
            </span>
            <div className="flex flex-wrap gap-3">
              {['Design', 'Development', 'Strategy'].map((tag, idx) => (
                <Link
                  key={idx}
                  href={`/blog?tag=${tag.toLowerCase()}`}
                  className="group relative px-5 py-2 bg-white text-[#5C5C5C] hover:text-[#C5A572] text-sm transition-colors overflow-hidden"
                >
                  <span className="relative z-10">#{tag}</span>
                  <motion.div
                    className="absolute bottom-0 left-0 w-0 h-px bg-[#C5A572] group-hover:w-full transition-all duration-500"
                  />
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Share Section */}
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-16"
          >
            <div className="flex items-center gap-6">
              <span className="text-[#1C1C1C] text-sm tracking-wide flex items-center gap-2">
                <span className="text-[#C5A572]">◈</span>
                Share this article
              </span>
              <div className="flex gap-3">
                {[
                  { name: 'TW', icon: '𝕏' },
                  { name: 'LI', icon: 'in' },
                  { name: 'FB', icon: 'f' },
                  { name: 'PT', icon: '📍' }
                ].map((social, idx) => (
                  <motion.a
                    key={idx}
                    href="#"
                    whileHover={{ y: -3 }}
                    className="group relative w-10 h-10 border border-[#C5A572]/30 hover:border-[#C5A572] transition-colors duration-500 flex items-center justify-center overflow-hidden"
                  >
                    <span className="relative z-10 text-xs text-[#C5A572] group-hover:text-white transition-colors duration-500">
                      {social.icon}
                    </span>
                    <motion.div
                      className="absolute inset-0 bg-[#C5A572]"
                      initial={{ scale: 0 }}
                      whileHover={{ scale: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.a>
                ))}
              </div>
            </div>

            <Link
              href="#"
              className="flex items-center gap-2 text-[#5C5C5C] hover:text-[#C5A572] transition-colors group"
            >
              <span className="text-sm">Copy link</span>
              <span className="text-lg group-hover:rotate-12 transition-transform">🔗</span>
            </Link>
          </motion.div>

          {/* Author Bio */}
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="relative bg-white p-12 mb-16 shadow-xl"
          >
            {/* Decorative Border */}
            <div className="absolute top-0 left-0 w-0 h-px bg-[#C5A572] group-hover:w-full transition-all duration-700" />
            <div className="absolute bottom-0 right-0 w-0 h-px bg-[#C5A572] group-hover:w-full transition-all duration-700" />
            
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#C5A572] to-[#E5D4B3] flex items-center justify-center">
                  <span className="text-3xl text-white">👤</span>
                </div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-[#C5A572] rounded-full flex items-center justify-center text-white text-sm">
                  ✦
                </div>
              </div>
              
              <div className="flex-1 text-center md:text-left">
                <h3 className="font-serif text-2xl text-[#1C1C1C] mb-2">Written by Admin</h3>
                <p className="text-[#5C5C5C] text-sm font-light mb-4">
                  Senior strategist and digital designer with over a decade of experience in creating impactful digital experiences for global brands.
                </p>
                <div className="flex justify-center md:justify-start gap-4">
                  {['TW', 'LI', 'IG'].map((social, idx) => (
                    <a
                      key={idx}
                      href="#"
                      className="text-[#8C8C8C] hover:text-[#C5A572] transition-colors text-sm"
                    >
                      {social}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* CTA Card */}
          <motion.div
            variants={fadeInUp}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="relative bg-[#1C1C1C] p-16 text-center overflow-hidden group mb-16"
          >
            {/* Decorative Elements */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#C5A57210_1px,transparent_1px),linear-gradient(to_bottom,#C5A57210_1px,transparent_1px)] bg-[size:2rem_2rem]" />
            <div className="absolute top-10 right-10 w-32 h-32 border border-[#C5A572]/20 rounded-full animate-spin-slow" />
            <div className="absolute bottom-10 left-10 w-32 h-32 border border-[#C5A572]/20 rounded-full animate-spin-slow" />
            
            {/* Floating Icons */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute top-20 left-20 text-2xl text-[#C5A572]/20"
            >
              ✦
            </motion.div>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, delay: 1 }}
              className="absolute bottom-20 right-20 text-2xl text-[#C5A572]/20"
            >
              ◈
            </motion.div>
            
            <div className="relative z-10">
              <span className="text-[#C5A572] text-xs tracking-[0.3em] uppercase mb-4 block">
                Let's Collaborate
              </span>
              <h3 className="font-serif text-4xl text-white mb-6">
                Ready to start your project?
              </h3>
              <p className="text-[#E5D4B3] text-lg mb-8 max-w-xl mx-auto font-light">
                Let's work together to bring your ideas to life with innovative solutions
              </p>
              <Link href="/contact">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative inline-flex items-center px-12 py-5 bg-[#C5A572] text-[#1C1C1C] font-light tracking-wide overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-3">
                    Get In Touch
                    <span className="text-xl group-hover:translate-x-2 transition-transform">→</span>
                  </span>
                  <motion.div
                    className="absolute inset-0 bg-white"
                    initial={{ x: '100%' }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.5 }}
                  />
                </motion.button>
              </Link>
            </div>
          </motion.div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <motion.div
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-4 mb-12">
                <span className="text-3xl text-[#C5A572]">◈</span>
                <h3 className="font-serif text-3xl text-[#1C1C1C]">Related Articles</h3>
              </div>
              
              <motion.div
                variants={staggerContainer}
                initial="initial"
                animate="animate"
                className="grid grid-cols-1 md:grid-cols-3 gap-8"
              >
                {relatedPosts.map((relPost, idx) => (
                  <motion.div
                    key={relPost.id}
                    variants={fadeInUp}
                    whileHover={{ y: -8 }}
                    className="group"
                  >
                    <Link href={`/blog/${relPost.attributes.slug}`}>
                      <div className="bg-white shadow-lg hover:shadow-xl transition-all duration-500 h-full">
                        <div className="relative h-48 overflow-hidden">
                          {relPost.attributes.image ? (
                            <img
                              src={relPost.attributes.image}
                              alt={relPost.attributes.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-[#1C1C1C] to-[#2C2C2C] flex items-center justify-center">
                              <span className="text-4xl text-[#C5A572] opacity-30">✦</span>
                            </div>
                          )}
                          
                          {/* Category Badge */}
                          {relPost.relationships?.category && (
                            <div className="absolute top-4 left-4">
                              <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs text-[#1C1C1C] border border-[#C5A572]/30">
                                {categories.find(c => c.id === relPost.relationships.category.data.id)?.attributes.name}
                              </span>
                            </div>
                          )}
                        </div>
                        
                        <div className="p-6">
                          <p className="text-xs text-[#8C8C8C] mb-2 flex items-center gap-2">
                            <span className="text-[#C5A572]">◈</span>
                            {new Date(relPost.attributes.createdAt).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </p>
                          <h4 className="font-serif text-lg text-[#1C1C1C] group-hover:text-[#C5A572] transition-colors line-clamp-2">
                            {relPost.attributes.title}
                          </h4>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          )}

          {/* Back Link */}
          <div className="mt-16 text-center">
            <Link 
              href="/blog" 
              className="inline-flex items-center gap-2 text-[#5C5C5C] hover:text-[#C5A572] transition-colors group"
            >
              <span className="group-hover:-translate-x-2 transition-transform">←</span>
              <span className="text-sm tracking-wide">Back to all articles</span>
              <span className="w-8 h-px bg-[#C5A572] group-hover:w-12 transition-all duration-500" />
            </Link>
          </div>
        </div>
      </article>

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
      `}</style>
    </div>
  );
}