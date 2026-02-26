'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState } from 'react';

const services = [
  {
    id: 1,
    title: 'Digital Strategy',
    description: 'Data-driven strategies that transform your business presence',
    fullDescription: 'Comprehensive digital strategies that align with your business goals, leveraging market insights and user behavior to create impactful online experiences.',
    features: ['Market Research', 'Competitor Analysis', 'User Journey Mapping', 'ROI Optimization'],
    icon: '◈',
    color: 'from-[#C5A572] to-[#E5D4B3]',
  },
  {
    id: 2,
    title: 'Product Design',
    description: 'Elegant interfaces crafted with precision and purpose',
    fullDescription: 'Beautiful, intuitive product designs that delight users and drive engagement through thoughtful UX research and pixel-perfect execution.',
    features: ['UI/UX Design', 'Wireframing', 'Prototyping', 'Design Systems'],
    icon: '◇',
    color: 'from-[#C5A572] to-[#D4BC96]',
  },
  {
    id: 3,
    title: 'Development',
    description: 'Robust architecture built for scale and performance',
    fullDescription: 'Scalable, performant web applications built with modern technologies, ensuring reliability and future-proof solutions.',
    features: ['Next.js/React', 'Node.js', 'Database Design', 'API Development'],
    icon: '▣',
    color: 'from-[#B89A6E] to-[#C5A572]',
  },
  {
    id: 4,
    title: 'Brand Identity',
    description: 'Distinctive identities that resonate with your audience',
    fullDescription: 'Memorable brand identities that capture your essence and connect with your target audience across all touchpoints.',
    features: ['Logo Design', 'Brand Guidelines', 'Visual Identity', 'Brand Strategy'],
    icon: '◉',
    color: 'from-[#C5A572] to-[#E5D4B3]',
  },
  {
    id: 5,
    title: 'Content Strategy',
    description: 'Compelling narratives that drive engagement',
    fullDescription: 'Strategic content creation that tells your story, engages your audience, and drives meaningful actions.',
    features: ['Content Planning', 'Copywriting', 'SEO Strategy', 'Content Marketing'],
    icon: '◆',
    color: 'from-[#B89A6E] to-[#D4BC96]',
  },
  {
    id: 6,
    title: 'Analytics',
    description: 'Insightful metrics to guide your decisions',
    fullDescription: 'Data-driven insights that help you understand user behavior and make informed business decisions.',
    features: ['Data Analysis', 'Performance Tracking', 'User Analytics', 'Reporting'],
    icon: '◈',
    color: 'from-[#C5A572] to-[#B89A6E]',
  },
];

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

export default function Services() {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div className="bg-[#FAF9F7] overflow-hidden">
      {/* Luxury Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/noise.png')] opacity-20 mix-blend-overlay" />
        <div className="absolute top-40 right-20 w-64 h-64 border border-[#C5A572]/20 rounded-full" />
        <div className="absolute bottom-40 left-20 w-64 h-64 border border-[#C5A572]/20 rounded-full" />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center bg-[#1C1C1C] overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#C5A57220_1px,transparent_1px),linear-gradient(to_bottom,#C5A57220_1px,transparent_1px)] bg-[size:4rem_4rem]" />
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#C5A572]/10 to-transparent" />
        </div>

        <div className="container-max relative z-10 py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="inline-flex items-center gap-2 text-[#C5A572] text-xs tracking-[0.3em] uppercase mb-6 border-b border-[#C5A572] pb-2">
              Our Expertise
            </span>
            <h1 className="font-serif text-5xl md:text-7xl text-white mb-6">
              Services that
              <span className="block text-[#C5A572] font-light italic mt-2">define excellence</span>
            </h1>
            <p className="text-[#E5D4B3] text-lg leading-relaxed font-light">
              Comprehensive digital solutions tailored to your business needs, delivered with precision and elegance.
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

      {/* Services Grid */}
      <section className="py-32">
        <div className="container-max">
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E5D4B3]"
          >
            {services.map((service) => (
              <motion.div
                key={service.id}
                variants={fadeInUp}
                onHoverStart={() => setHoveredId(service.id)}
                onHoverEnd={() => setHoveredId(null)}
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
                  {/* Icon */}
                  <div className="text-5xl text-[#C5A572] mb-8 font-serif transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-700">
                    {service.icon}
                  </div>
                  
                  {/* Title */}
                  <h3 className="font-serif text-2xl text-[#1C1C1C] mb-4">
                    {service.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-[#5C5C5C] text-sm leading-relaxed font-light mb-6">
                    {service.description}
                  </p>
                  
                  {/* Features - muncul saat hover */}
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={hoveredId === service.id ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
                    transition={{ duration: 0.5 }}
                    className="overflow-hidden"
                  >
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="text-sm text-[#5C5C5C] flex items-center">
                          <span className="w-1 h-1 bg-[#C5A572] rounded-full mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                  
                  {/* Decorative Line */}
                  <div className="w-12 h-px bg-[#C5A572] group-hover:w-20 transition-all duration-700" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-32 bg-white">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <span className="text-[#C5A572] text-xs tracking-[0.3em] uppercase mb-4 block">
              Our Process
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1C1C1C] mb-6">
              How we
              <span className="block text-[#C5A572] font-light italic mt-2">bring ideas to life</span>
            </h2>
            <div className="w-24 h-px bg-[#C5A572] mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery', desc: 'Understanding your vision, goals, and challenges through in-depth consultation.' },
              { step: '02', title: 'Strategy', desc: 'Developing tailored solutions and comprehensive project roadmaps.' },
              { step: '03', title: 'Execution', desc: 'Bringing concepts to life with precision, care, and attention to detail.' },
              { step: '04', title: 'Evolution', desc: 'Continuous support, optimization, and growth for lasting success.' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className="relative group"
              >
                <div className="text-center p-8">
                  <div className="font-serif text-5xl text-[#C5A572] mb-4 opacity-50 group-hover:opacity-100 transition-opacity duration-700">
                    {item.step}
                  </div>
                  <h3 className="font-serif text-xl text-[#1C1C1C] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[#5C5C5C] text-sm font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                {idx < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-px bg-gradient-to-r from-[#C5A572] to-transparent" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-[#1C1C1C] relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('/pattern.png')] opacity-5" />
          <div className="absolute top-20 right-20 w-96 h-96 border border-[#C5A572]/20 rounded-full" />
          <div className="absolute bottom-20 left-20 w-96 h-96 border border-[#C5A572]/20 rounded-full" />
        </div>

        <div className="container-max relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#C5A572] text-xs tracking-[0.3em] uppercase mb-4 block">
              Let's Collaborate
            </span>
            
            <h2 className="font-serif text-4xl md:text-6xl text-white mb-8">
              Ready to start
              <span className="block text-[#C5A572] font-light italic mt-4">your project?</span>
            </h2>
            
            <div className="w-24 h-px bg-[#C5A572] mx-auto mb-8" />
            
            <p className="text-[#E5D4B3] text-lg mb-12 max-w-2xl mx-auto font-light">
              Let's discuss how we can help transform your digital presence with our expertise.
            </p>
            
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-block"
            >
              <Link href="/contact" className="group relative inline-flex items-center justify-center px-12 py-5 bg-[#C5A572] text-[#1C1C1C] text-lg font-light tracking-wide overflow-hidden">
                <span className="relative z-10">Start a Conversation</span>
                <motion.div
                  className="absolute inset-0 bg-white"
                  initial={{ x: '100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}