'use client';

import Link from 'next/link';
import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const services = [
  {
    id: 1,
    title: 'Digital Strategy',
    description: 'Data-driven strategies that transform your business presence',
    icon: '◈',
    color: 'from-[#C5A572] to-[#E5D4B3]',
    delay: 0.1
  },
  {
    id: 2,
    title: 'Product Design',
    description: 'Elegant interfaces crafted with precision and purpose',
    icon: '◇',
    color: 'from-[#C5A572] to-[#D4BC96]',
    delay: 0.2
  },
  {
    id: 3,
    title: 'Development',
    description: 'Robust architecture built for scale and performance',
    icon: '▣',
    color: 'from-[#B89A6E] to-[#C5A572]',
    delay: 0.3
  },
  {
    id: 4,
    title: 'Brand Identity',
    description: 'Distinctive identities that resonate with your audience',
    icon: '◉',
    color: 'from-[#C5A572] to-[#E5D4B3]',
    delay: 0.4
  },
  {
    id: 5,
    title: 'Content Strategy',
    description: 'Compelling narratives that drive engagement',
    icon: '◆',
    color: 'from-[#B89A6E] to-[#D4BC96]',
    delay: 0.5
  },
  {
    id: 6,
    title: 'Analytics',
    description: 'Insightful metrics to guide your decisions',
    icon: '◈',
    color: 'from-[#C5A572] to-[#B89A6E]',
    delay: 0.6
  },
];

const stats = [
  { value: '500+', label: 'Projects Completed', icon: '◈' },
  { value: '150+', label: 'Happy Clients', icon: '◇' },
  { value: '12+', label: 'Industry Awards', icon: '◉' },
  { value: '8+', label: 'Years Excellence', icon: '◆' },
];

const testimonials = [
  {
    quote: "They didn't just build a website; they transformed our entire digital presence. Outstanding creativity and execution.",
    author: "Sarah Johnson",
    role: "CEO, TechStart",
    image: "/testimonials/sarah.jpg"
  },
  {
    quote: "The team's attention to detail and innovative approach exceeded all our expectations. True partners in every sense.",
    author: "Michael Chen",
    role: "Creative Director, DesignHub",
    image: "/testimonials/michael.jpg"
  },
  {
    quote: "Working with them feels like having a superpower for your brand. Absolutely phenomenal work.",
    author: "Emma Williams",
    role: "Founder, CreativeLabs",
    image: "/testimonials/emma.jpg"
  }
];

export default function Home() {
  const [latestPosts, setLatestPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);
  const isHeroInView = useInView(heroRef, { once: true });

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await fetch('/api/blog?published=true');
        const data = await res.json();
        setLatestPosts(data.data?.slice(0, 2) || []);
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setLoading(false);
      }
    };

    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 10,
        y: (e.clientY / window.innerHeight - 0.5) * 10,
      });
    };

    fetchPosts();
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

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

  const parallaxStyle = {
    transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`
  };

  return (
    <div className="bg-[#FAF9F7] overflow-hidden">
      {/* Hero Section - Luxury Minimalist with Dark Background */}
       <section ref={heroRef} className="relative min-h-screen flex items-center bg-[#1C1C1C] overflow-hidden py-4">
        {/* Animated Grid Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#C5A57220_1px,transparent_1px),linear-gradient(to_bottom,#C5A57220_1px,transparent_1px)] bg-[size:6rem_6rem]" />
        </div>

        {/* Decorative Elements */}
        <motion.div
          animate={parallaxStyle}
          transition={{ type: "spring", stiffness: 30, damping: 20 }}
          className="absolute top-20 left-20 w-96 h-96 border border-[#C5A572]/20 rounded-full"
        />
        <motion.div
          animate={parallaxStyle}
          transition={{ type: "spring", stiffness: 30, damping: 20, delay: 0.1 }}
          className="absolute bottom-20 right-20 w-96 h-96 border border-[#C5A572]/20 rounded-full"
        />
        
        {/* Gradient Orbs */}
        <div className="absolute top-40 -left-20 w-80 h-80 bg-[#C5A572]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-40 -right-20 w-80 h-80 bg-[#C5A572]/10 rounded-full blur-3xl" />

        <div className="container-max relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center min-h-screen">
            {/* Left Side - Content */}
            <motion.div
              variants={fadeInUp}
              initial="initial"
              animate={isHeroInView ? "animate" : "initial"}
              className="relative"
            >
              {/* Decorative Line */}
              <motion.div
                animate={parallaxStyle}
                transition={{ type: "spring", stiffness: 30, damping: 20 }}
                className="absolute -top-20 -left-20 w-px h-40 bg-gradient-to-b from-transparent via-[#C5A572] to-transparent"
              />
              
              <span className="inline-flex items-center gap-3 text-[#C5A572] text-xs tracking-[0.3em] uppercase mb-8">
                <span className="w-8 h-px bg-[#C5A572]" />
                Since 2026
              </span>
              
              <h1 className="font-serif text-6xl md:text-8xl mb-8 leading-[1.1]">
                <span className="text-white">Crafting</span>
                <span className="block text-[#C5A572] font-light italic mt-2">Digital Excellence</span>
              </h1>
              
              <p className="text-lg text-[#E5D4B3] mb-12 leading-relaxed max-w-md font-light">
                We partner with visionary brands to create distinctive digital products that leave lasting impressions.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Link href="/contact" className="group relative inline-flex items-center justify-center px-10 py-5 bg-[#C5A572] text-[#1C1C1C] font-light tracking-wide overflow-hidden">
                    <span className="relative z-10">Start a Project</span>
                    <motion.div
                      className="absolute inset-0 bg-white"
                      initial={{ y: '100%' }}
                      whileHover={{ y: 0 }}
                      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                    />
                  </Link>
                </motion.div>
                
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Link href="/work" className="inline-flex items-center justify-center px-10 py-5 border border-[#C5A572] text-[#C5A572] font-light tracking-wide hover:bg-[#C5A572] hover:text-[#1C1C1C] transition-all duration-500">
                    View Our Work
                  </Link>
                </motion.div>
              </div>

              {/* Stats with Luxury Style */}
              <motion.div 
                variants={staggerContainer}
                initial="initial"
                animate={isHeroInView ? "animate" : "initial"}
                className="grid grid-cols-2 gap-12 mt-20 pt-12 border-t border-[#C5A572]/20"
              >
                {stats.slice(0, 2).map((stat, index) => (
                  <motion.div
                    key={index}
                    variants={fadeInUp}
                    className="flex items-center gap-4"
                  >
                    <span className="text-3xl text-[#C5A572] font-serif">{stat.icon}</span>
                    <div>
                      <div className="text-4xl font-serif text-white mb-1">{stat.value}</div>
                      <div className="text-xs text-[#E5D4B3] tracking-wider uppercase">{stat.label}</div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right Side - Enhanced with Text */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isHeroInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative hidden lg:block"
            >
              <div className="relative aspect-[4/5]">
                {/* Luxury Frame */}
                <div className="absolute inset-0 border-2 border-[#C5A572] transform translate-x-8 translate-y-8" />
                <div className="absolute inset-0 bg-gradient-to-br from-[#2C2C2C] to-[#1C1C1C] flex items-center justify-center overflow-hidden">
                  <div className="relative w-full h-full">
                    {/* Grid Background */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#C5A57220_1px,transparent_1px),linear-gradient(to_bottom,#C5A57220_1px,transparent_1px)] bg-[size:2rem_2rem]" />
                    
                    {/* Animated Circles */}
                    <motion.div
                      animate={{
                        rotate: 360,
                        scale: [1, 1.2, 1],
                      }}
                      transition={{ 
                        rotate: { duration: 60, repeat: Infinity, ease: "linear" },
                        scale: { duration: 8, repeat: Infinity, ease: "easeInOut" }
                      }}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-[#C5A572]/30 rounded-full"
                    />
                    <motion.div
                      animate={{
                        rotate: -360,
                        scale: [1, 1.1, 1],
                      }}
                      transition={{ 
                        rotate: { duration: 40, repeat: Infinity, ease: "linear" },
                        scale: { duration: 6, repeat: Infinity, ease: "easeInOut" }
                      }}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-[#C5A572]/40 rounded-full"
                    />
                    
                    {/* Center Icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.span 
                        animate={{ 
                          scale: [1, 1.2, 1],
                          opacity: [0.3, 0.5, 0.3]
                        }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className="text-8xl text-[#C5A572]"
                      >
                        ✦
                      </motion.span>
                    </div>

                    {/* Decorative Text Elements */}
                    <div className="absolute top-12 left-12">
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                        className="space-y-2"
                      >
                        <p className="text-[#C5A572] text-xs tracking-[0.3em]">INNOVATION</p>
                        <p className="text-white/40 text-sm font-light">•  •  •</p>
                      </motion.div>
                    </div>

                    <div className="absolute bottom-12 right-12">
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.7, duration: 0.8 }}
                        className="space-y-2 text-right"
                      >
                        <p className="text-[#C5A572] text-xs tracking-[0.3em]">EXCELLENCE</p>
                        <p className="text-white/40 text-sm font-light">✦ ✦ ✦</p>
                      </motion.div>
                    </div>

                    <div className="absolute top-1/2 -right-8 transform -translate-y-1/2">
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                        className="vertical-text"
                      >
                        <span className="text-[#C5A572]/30 text-xs tracking-[0.5em] whitespace-nowrap rotate-90 block origin-left">
                          •  E S T .  2 0 2 0  •
                        </span>
                      </motion.div>
                    </div>

                    <div className="absolute bottom-1/2 -left-8 transform translate-y-1/2">
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.9, duration: 0.8 }}
                        className="vertical-text"
                      >
                        <span className="text-[#C5A572]/30 text-xs tracking-[0.5em] whitespace-nowrap -rotate-90 block origin-right">
                          •  S T U D I O . M  •
                        </span>
                      </motion.div>
                    </div>

                    {/* Floating Numbers */}
                    <motion.div
                      animate={{ 
                        y: [0, -10, 0],
                        opacity: [0.2, 0.4, 0.2]
                      }}
                      transition={{ duration: 5, repeat: Infinity }}
                      className="absolute top-1/3 left-1/4"
                    >
                      <span className="text-4xl text-[#C5A572]/20 font-serif">✦</span>
                    </motion.div>

                    <motion.div
                      animate={{ 
                        y: [0, 10, 0],
                        opacity: [0.2, 0.4, 0.2]
                      }}
                      transition={{ duration: 6, repeat: Infinity, delay: 1 }}
                      className="absolute bottom-1/3 right-1/4"
                    >
                      <span className="text-4xl text-[#C5A572]/20 font-serif">◈</span>
                    </motion.div>

                    <motion.div
                      animate={{ 
                        rotate: 360,
                        scale: [1, 1.2, 1]
                      }}
                      transition={{ duration: 10, repeat: Infinity }}
                      className="absolute top-1/2 left-1/4"
                    >
                      <span className="text-2xl text-[#C5A572]/20 font-serif">◇</span>
                    </motion.div>

                    <motion.div
                      animate={{ 
                        rotate: -360,
                        scale: [1, 1.2, 1]
                      }}
                      transition={{ duration: 12, repeat: Infinity }}
                      className="absolute bottom-1/2 right-1/4"
                    >
                      <span className="text-2xl text-[#C5A572]/20 font-serif">◆</span>
                    </motion.div>

                    {/* Quotes */}
                    <div className="absolute top-1/4 right-12">
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 1 }}
                        className="text-white/10 text-4xl font-serif"
                      >
                        "
                      </motion.p>
                    </div>

                    <div className="absolute bottom-1/4 left-12">
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.1, duration: 1 }}
                        className="text-white/10 text-4xl font-serif"
                      >
                        "
                      </motion.p>
                    </div>

                    {/* Tahun dengan efek glow */}
                    <div className="absolute bottom-12 left-12">
                      <motion.div
                        animate={{ 
                          textShadow: [
                            "0 0 10px rgba(197,165,114,0.2)",
                            "0 0 20px rgba(197,165,114,0.4)",
                            "0 0 10px rgba(197,165,114,0.2)"
                          ]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-7xl font-serif text-[#C5A572]/10"
                      >
                        26
                      </motion.div>
                    </div>

                    <div className="absolute top-12 right-12">
                      <motion.div
                        animate={{ 
                          textShadow: [
                            "0 0 10px rgba(197,165,114,0.2)",
                            "0 0 20px rgba(197,165,114,0.4)",
                            "0 0 10px rgba(197,165,114,0.2)"
                          ]
                        }}
                        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                        className="text-7xl font-serif text-[#C5A572]/10"
                      >
                        20
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-px h-20 bg-gradient-to-b from-transparent via-[#C5A572] to-transparent" />
        </motion.div>
      </section>

      {/* Services Section - Luxury Grid */}
      <section className="py-32 bg-[#FAF9F7]">
        <div className="container-max">
          <motion.div 
            variants={fadeInUp}
            whileInView="animate"
            initial="initial"
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <span className="text-[#C5A572] text-xs tracking-[0.3em] uppercase mb-4 block">
              Our Expertise
            </span>
            <h2 className="font-serif text-5xl md:text-6xl text-[#1C1C1C] mb-6">
              Capabilities that
              <span className="block text-[#C5A572] font-light italic mt-2">define excellence</span>
            </h2>
            <div className="w-24 h-px bg-[#C5A572] mx-auto" />
          </motion.div>

          <motion.div 
            variants={staggerContainer}
            whileInView="animate"
            initial="initial"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E5D4B3]"
          >
            {services.map((service) => (
              <motion.div
                key={service.id}
                variants={fadeInUp}
                whileHover={{ y: -4 }}
                className="group relative bg-white p-12 transition-all duration-700 overflow-hidden"
              >
                {/* Hover Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-700`} />
                
                {/* Decorative Borders */}
                <div className="absolute top-0 left-0 w-0 h-px bg-[#C5A572] group-hover:w-full transition-all duration-700 delay-100" />
                <div className="absolute bottom-0 right-0 w-0 h-px bg-[#C5A572] group-hover:w-full transition-all duration-700 delay-100" />
                <div className="absolute top-0 left-0 w-px h-0 bg-[#C5A572] group-hover:h-full transition-all duration-700 delay-200" />
                <div className="absolute bottom-0 right-0 w-px h-0 bg-[#C5A572] group-hover:h-full transition-all duration-700 delay-200" />
                
                <div className="relative z-10">
                  <div className="text-5xl text-[#C5A572] mb-8 font-serif transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-700">
                    {service.icon}
                  </div>
                  
                  <h3 className="font-serif text-2xl text-[#1C1C1C] mb-4">
                    {service.title}
                  </h3>
                  
                  <p className="text-[#5C5C5C] text-sm leading-relaxed font-light">
                    {service.description}
                  </p>
                  
                  <div className="w-12 h-px bg-[#C5A572] mt-8 group-hover:w-20 transition-all duration-700" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 bg-white">
        <div className="container-max">
          <motion.div 
            variants={fadeInUp}
            whileInView="animate"
            initial="initial"
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <span className="text-[#C5A572] text-xs tracking-[0.3em] uppercase mb-4 block">
              Testimonials
            </span>
            <h2 className="font-serif text-5xl md:text-6xl text-[#1C1C1C] mb-6">
              What our
              <span className="block text-[#C5A572] font-light italic mt-2">clients say</span>
            </h2>
            <div className="w-24 h-px bg-[#C5A572] mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                whileInView="animate"
                initial="initial"
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -8 }}
                className="relative bg-[#FAF9F7] p-10 shadow-xl hover:shadow-2xl transition-all duration-700"
              >
                {/* Decorative Quote */}
                <div className="absolute top-6 right-8 text-7xl text-[#C5A572] opacity-10 font-serif">"</div>
                
                {/* Decorative Border */}
                <div className="absolute inset-0 border border-[#C5A572] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#C5A572] to-[#E5D4B3] flex items-center justify-center">
                      <span className="text-2xl text-white">{testimonial.image}</span>
                    </div>
                    <div>
                      <p className="font-serif text-lg text-[#1C1C1C]">{testimonial.author}</p>
                      <p className="text-xs text-[#8C8C8C] tracking-wide">{testimonial.role}</p>
                    </div>
                  </div>
                  
                  <p className="text-[#5C5C5C] text-sm leading-relaxed font-light italic">
                    "{testimonial.quote}"
                  </p>
                  
                  <div className="flex gap-1 mt-6">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-[#C5A572] text-xs">★</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-32 bg-[#FAF9F7]">
        <div className="container-max">
          <motion.div 
            variants={fadeInUp}
            whileInView="animate"
            initial="initial"
            viewport={{ once: true }}
            className="flex items-end justify-between mb-20"
          >
            <div>
              <span className="text-[#C5A572] text-xs tracking-[0.3em] uppercase mb-4 block">
                Latest Stories
              </span>
              <h2 className="font-serif text-5xl md:text-6xl text-[#1C1C1C]">
                Insights &
                <span className="block text-[#C5A572] font-light italic mt-2">Perspectives</span>
              </h2>
            </div>
            <Link href="/blog" className="hidden md:flex items-center gap-2 text-[#1C1C1C] font-light hover:text-[#C5A572] transition-colors group">
              <span>View All Articles</span>
              <span className="group-hover:translate-x-2 transition-transform duration-300">→</span>
            </Link>
          </motion.div>

          {loading ? (
            <div className="flex justify-center py-20">
              <div className="relative">
                <div className="w-16 h-16 border border-[#C5A572] rounded-full animate-spin border-t-transparent" />
              </div>
            </div>
          ) : latestPosts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-[#8C8C8C] font-light">Articles coming soon.</p>
            </div>
          ) : (
            <motion.div 
              variants={staggerContainer}
              whileInView="animate"
              initial="initial"
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-2 gap-12"
            >
              {latestPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  variants={fadeInUp}
                  whileHover={{ y: -8 }}
                >
                  <Link href={`/blog/${post.attributes.slug}`} className="group block">
                    <div className="relative aspect-[16/10] mb-8 overflow-hidden">
                      {post.attributes.image ? (
                        <img
                          src={post.attributes.image}
                          alt={post.attributes.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#1C1C1C] to-[#2C2C2C] flex items-center justify-center">
                          <span className="text-6xl text-[#C5A572] opacity-30">✦</span>
                        </div>
                      )}
                      {/* Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                      
                      {/* Decorative Border */}
                      <div className="absolute inset-0 border border-[#C5A572] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                    </div>
                    
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        <span className="text-[#C5A572] text-xs tracking-wider uppercase border-b border-[#C5A572] pb-1">
                          Featured
                        </span>
                        <span className="text-xs text-[#8C8C8C]">
                          {new Date(post.attributes.createdAt).toLocaleDateString('en-US', {
                            month: 'long',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </span>
                      </div>
                      
                      <h3 className="font-serif text-2xl text-[#1C1C1C] group-hover:text-[#C5A572] transition-colors line-clamp-2">
                        {post.attributes.title}
                      </h3>
                      
                      <p className="text-[#5C5C5C] text-sm font-light leading-relaxed line-clamp-2">
                        {post.attributes.content.substring(0, 120)}...
                      </p>
                      
                      <span className="inline-flex items-center text-sm text-[#1C1C1C] font-light group-hover:text-[#C5A572] group-hover:gap-4 transition-all">
                        Read Article
                        <span className="ml-2 text-[#C5A572]">→</span>
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          )}

          <div className="text-center mt-16 md:hidden">
            <Link href="/blog" className="inline-flex items-center gap-2 text-[#1C1C1C] font-light border-b border-[#C5A572] pb-1">
              View All Articles
              <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-32 bg-[#1C1C1C] text-white">
        <div className="container-max">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-16">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="text-4xl text-[#C5A572] mb-4 font-serif transform group-hover:scale-110 transition-transform duration-700">
                  {stat.icon}
                </div>
                <div className="font-serif text-4xl text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-xs text-[#8C8C8C] tracking-wider uppercase">
                  {stat.label}
                </div>
                <div className="w-0 h-px bg-[#C5A572] mx-auto mt-6 group-hover:w-12 transition-all duration-700" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-40 bg-white relative overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('/pattern.png')] opacity-5" />
          <div className="absolute top-20 left-20 w-64 h-64 border border-[#C5A572]/20 rounded-full" />
          <div className="absolute bottom-20 right-20 w-64 h-64 border border-[#C5A572]/20 rounded-full" />
        </div>

        <div className="container-max relative z-10 text-center">
          <motion.div
            variants={fadeInUp}
            whileInView="animate"
            initial="initial"
            viewport={{ once: true }}
          >
            <span className="text-[#C5A572] text-xs tracking-[0.3em] uppercase mb-4 block">
              Let's Collaborate
            </span>
            
            <h2 className="font-serif text-5xl md:text-7xl text-[#1C1C1C] mb-8">
              Ready to elevate
              <span className="block text-[#C5A572] font-light italic mt-4">your digital presence?</span>
            </h2>
            
            <div className="w-24 h-px bg-[#C5A572] mx-auto mb-8" />
            
            <p className="text-lg text-[#5C5C5C] mb-12 max-w-2xl mx-auto font-light">
              We're always excited to hear about new projects and opportunities. Let's create something amazing together.
            </p>
            
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-block"
            >
              <Link href="/contact" className="group relative inline-flex items-center justify-center px-16 py-6 bg-[#1C1C1C] text-white text-lg font-light tracking-wide overflow-hidden">
                <span className="relative z-10">Start a Conversation</span>
                <motion.div
                  className="absolute inset-0 bg-[#C5A572]"
                  initial={{ x: '100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <style jsx>{`
        .bg-gradient-radial {
          background: radial-gradient(circle at center, var(--tw-gradient-from) 0%, var(--tw-gradient-to) 70%);
        }
      `}</style>
    </div>
  );
}