'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const values = [
  {
    title: 'Innovation',
    description: 'We embrace new ideas and technologies to stay ahead of the curve and deliver cutting-edge solutions.',
    icon: '✦',
  },
  {
    title: 'Excellence',
    description: 'We maintain the highest standards in everything we do, from design to development to customer service.',
    icon: '◈',
  },
  {
    title: 'Integrity',
    description: 'We build trust through honesty, transparency, and reliability in all our client relationships.',
    icon: '◇',
  },
  {
    title: 'Collaboration',
    description: 'We work closely with our clients as partners, ensuring their vision is realized at every step.',
    icon: '◉',
  },
  {
    title: 'Passion',
    description: 'We love what we do and it shows in the quality and dedication we bring to every project.',
    icon: '◆',
  },
  {
    title: 'Growth',
    description: 'We continuously learn and evolve to provide the best possible solutions for our clients.',
    icon: '▣',
  },
];

const team = [
  {
    name: 'Sarah Johnson',
    role: 'Founder & Creative Director',
    bio: 'With over 15 years of experience in digital design, Sarah leads our creative vision with passion and precision.',
    image: '👩‍💼',
  },
  {
    name: 'Michael Chen',
    role: 'Lead Developer',
    bio: 'Michael brings technical excellence and innovative solutions to every project, ensuring robust and scalable results.',
    image: '👨‍💻',
  },
  {
    name: 'Emma Williams',
    role: 'Strategy Director',
    bio: 'Emma combines strategic thinking with creative insight to develop comprehensive digital strategies.',
    image: '👩‍🎨',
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

export default function About() {
  return (
    <div className="bg-[#FAF9F7] overflow-hidden">
      {/* Luxury Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/noise.png')] opacity-20 mix-blend-overlay" />
        <div className="absolute top-40 left-20 w-64 h-64 border border-[#C5A572]/20 rounded-full" />
        <div className="absolute bottom-40 right-20 w-64 h-64 border border-[#C5A572]/20 rounded-full" />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center bg-[#1C1C1C] overflow-hidden">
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
              Our Story
            </span>
            <h1 className="font-serif text-5xl md:text-7xl text-white mb-6">
              Crafting digital
              <span className="block text-[#C5A572] font-light italic mt-2">excellence since 2026</span>
            </h1>
            <p className="text-[#E5D4B3] text-lg leading-relaxed font-light">
              We are a team of passionate creators dedicated to transforming businesses through innovative digital solutions.
            </p>
          </motion.div>
        </div>

        <motion.div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-px h-16 bg-gradient-to-b from-transparent via-[#C5A572] to-transparent" />
        </motion.div>
      </section>

      {/* Company Description */}
      <section className="py-32">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
            >
              <span className="text-[#C5A572] text-xs tracking-[0.3em] uppercase mb-4 block">
                Who We Are
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-[#1C1C1C] mb-8">
                A team of
                <span className="block text-[#C5A572] font-light italic mt-2">visionary creators</span>
              </h2>
              <div className="space-y-6 text-[#5C5C5C] font-light leading-relaxed">
                <p>
                  We are a team of passionate designers, developers, and strategists dedicated to transforming businesses through innovative digital solutions. With over a decade of combined experience, we've helped countless companies establish their online presence and achieve their business goals.
                </p>
                <p>
                  Our approach combines creative excellence with technical expertise, ensuring every project we undertake delivers measurable results and exceeds expectations.
                </p>
                <p>
                  From startups to established enterprises, we partner with clients to understand their unique challenges and create tailored solutions that drive growth and success.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative aspect-square">
                <div className="absolute inset-0 border-2 border-[#C5A572] transform translate-x-8 translate-y-8" />
                <div className="absolute inset-0 bg-gradient-to-br from-[#1C1C1C] to-[#2C2C2C] flex items-center justify-center">
                  <div className="text-center">
                    <div className="font-serif text-7xl text-[#C5A572] mb-4">✦</div>
                    <p className="text-white text-xl font-light">Est. 2026</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {[
              { value: '500+', label: 'Projects Completed', icon: '◈' },
              { value: '150+', label: 'Happy Clients', icon: '◇' },
              { value: '50+', label: 'Team Members', icon: '◉' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="text-4xl text-[#C5A572] mb-4 font-serif transform group-hover:scale-110 transition-transform duration-700">
                  {stat.icon}
                </div>
                <div className="font-serif text-5xl text-[#1C1C1C] mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-[#5C5C5C] tracking-wide uppercase">
                  {stat.label}
                </div>
                <div className="w-0 h-px bg-[#C5A572] mx-auto mt-6 group-hover:w-16 transition-all duration-700" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-32">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              {
                title: 'Our Vision',
                content: 'To be the leading digital transformation partner for businesses worldwide, empowering organizations to thrive in the digital age through innovative, sustainable, and user-centric solutions that create lasting impact.',
                icon: '👁️',
              },
              {
                title: 'Our Mission',
                content: 'To deliver exceptional digital solutions that combine cutting-edge technology with creative excellence, helping our clients achieve their business objectives and exceed customer expectations.',
                icon: '🎯',
              },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1 }}
                className="group relative bg-white p-12 shadow-xl hover:shadow-2xl transition-all duration-700"
              >
                <div className="absolute top-0 left-0 w-0 h-px bg-[#C5A572] group-hover:w-full transition-all duration-700" />
                <div className="absolute bottom-0 right-0 w-0 h-px bg-[#C5A572] group-hover:w-full transition-all duration-700" />
                
                <div className="text-4xl mb-6">{item.icon}</div>
                <h3 className="font-serif text-2xl text-[#1C1C1C] mb-4">{item.title}</h3>
                <p className="text-[#5C5C5C] font-light leading-relaxed">{item.content}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-32 bg-white">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="text-[#C5A572] text-xs tracking-[0.3em] uppercase mb-4 block">
              Core Values
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1C1C1C] mb-6">
              Principles that
              <span className="block text-[#C5A572] font-light italic mt-2">guide us</span>
            </h2>
            <div className="w-24 h-px bg-[#C5A572] mx-auto" />
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="group relative bg-[#FAF9F7] p-8 hover:bg-white transition-all duration-700"
              >
                <div className="text-3xl text-[#C5A572] mb-4 font-serif">{value.icon}</div>
                <h3 className="font-serif text-xl text-[#1C1C1C] mb-3">{value.title}</h3>
                <p className="text-[#5C5C5C] text-sm font-light leading-relaxed">{value.description}</p>
                <div className="w-12 h-px bg-[#C5A572] mt-6 group-hover:w-20 transition-all duration-700" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-32">
        <div className="container-max">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="text-[#C5A572] text-xs tracking-[0.3em] uppercase mb-4 block">
              Our Team
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1C1C1C] mb-6">
              The people
              <span className="block text-[#C5A572] font-light italic mt-2">behind the magic</span>
            </h2>
            <div className="w-24 h-px bg-[#C5A572] mx-auto" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group text-center"
              >
                <div className="relative mb-6 inline-block">
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-[#C5A572] to-[#E5D4B3] flex items-center justify-center text-4xl">
                    {member.image}
                  </div>
                  <div className="absolute inset-0 rounded-full border-2 border-[#C5A572] opacity-0 group-hover:opacity-100 scale-110 group-hover:scale-100 transition-all duration-700" />
                </div>
                <h3 className="font-serif text-xl text-[#1C1C1C] mb-2">{member.name}</h3>
                <p className="text-[#C5A572] text-sm mb-3">{member.role}</p>
                <p className="text-[#5C5C5C] text-sm font-light leading-relaxed">{member.bio}</p>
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
              Let's Work Together
            </span>
            
            <h2 className="font-serif text-4xl md:text-6xl text-white mb-8">
              Ready to bring your
              <span className="block text-[#C5A572] font-light italic mt-4">vision to life?</span>
            </h2>
            
            <div className="w-24 h-px bg-[#C5A572] mx-auto mb-8" />
            
            <p className="text-[#E5D4B3] text-lg mb-12 max-w-2xl mx-auto font-light">
              Let's discuss how we can help you achieve your digital goals with our expertise.
            </p>
            
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-block"
            >
              <Link href="/contact" className="group relative inline-flex items-center justify-center px-12 py-5 bg-[#C5A572] text-[#1C1C1C] text-lg font-light tracking-wide overflow-hidden">
                <span className="relative z-10">Get In Touch</span>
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