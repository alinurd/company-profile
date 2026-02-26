'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    budget: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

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

    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true);
      setFormData({ name: '', email: '', company: '', phone: '', budget: '', message: '' });
      setLoading(false);
      setTimeout(() => setSubmitted(false), 5000);
    }, 1000);
  };

  const contactInfo = [
    { icon: '✉', label: 'Email', value: 'alinrdn@studio.com', link: 'mailto:alinrdn@studio.com' },
    { icon: '📞', label: 'Phone', value: '+62 123-456-789', link: 'tel:+62123456789' },
    { icon: '📍', label: 'Studio', value: 'Bogor-West Java, INA', link: null },
    { icon: '⏰', label: 'Hours', value: 'Mon-Fri, 9am-6pm', link: null },
  ];

  const budgetOptions = [
    'Under $10k',
    '$10k - $25k',
    '$25k - $50k',
    '$50k - $100k',
    '$100k+',
  ];

  const fadeInUp = {
    initial: { opacity: 0, y: 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }
  };

  return (
    <div className="bg-[#FAF9F7] overflow-hidden">
      {/* Luxury Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/noise.png')] opacity-20 mix-blend-overlay" />
        <div className="absolute top-40 right-20 w-96 h-96 border border-[#C5A572]/20 rounded-full" />
        <div className="absolute bottom-40 left-20 w-96 h-96 border border-[#C5A572]/20 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-[#C5A572]/5 to-transparent" />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center bg-[#1C1C1C] overflow-hidden">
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
              Get In Touch
            </span>
            <h1 className="font-serif text-5xl md:text-7xl text-white mb-6">
              Let's create
              <span className="block text-[#C5A572] font-light italic mt-2">something extraordinary</span>
            </h1>
            <p className="text-[#E5D4B3] text-lg leading-relaxed font-light">
              Have a vision in mind? We're here to bring it to life with elegance and precision.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-32">
        <div className="container-max max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Contact Info - Left Side */}
            <motion.div
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="relative"
            >
              {/* Decorative Element */}
              <div className="absolute -top-10 -left-10 w-32 h-32 border border-[#C5A572]/20 rounded-full" />
              
              <h2 className="font-serif text-4xl text-[#1C1C1C] mb-6">
                We'd love to hear
                <span className="block text-[#C5A572] font-light italic mt-2">from you</span>
              </h2>
              
              <p className="text-[#5C5C5C] font-light leading-relaxed mb-12 text-lg">
                Whether you have a question about our services, need pricing information, or want to discuss a potential project, our team is ready to assist you.
              </p>

              {/* Contact Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                {contactInfo.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="group relative bg-white p-6 shadow-lg hover:shadow-xl transition-all duration-500"
                  >
                    {/* Decorative Border */}
                    <div className="absolute top-0 left-0 w-0 h-px bg-[#C5A572] group-hover:w-full transition-all duration-700" />
                    <div className="absolute bottom-0 right-0 w-0 h-px bg-[#C5A572] group-hover:w-full transition-all duration-700" />
                    
                    <div className="text-3xl text-[#C5A572] mb-3">{item.icon}</div>
                    <p className="text-sm text-[#5C5C5C] mb-1">{item.label}</p>
                    {item.link ? (
                      <a 
                        href={item.link}
                        className="font-serif text-base text-[#1C1C1C] hover:text-[#C5A572] transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="font-serif text-base text-[#1C1C1C]">{item.value}</p>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Social Links */}
              <div className="pt-8 border-t border-[#E5D4B3]">
                <p className="text-sm text-[#5C5C5C] mb-4">Connect with us</p>
                <div className="flex gap-4">
                  {[
                    { name: 'TW', icon: '𝕏' },
                    { name: 'LI', icon: 'in' },
                    { name: 'IG', icon: '◈' },
                    { name: 'BE', icon: '◆' },
                  ].map((social, idx) => (
                    <motion.a
                      key={idx}
                      href="#"
                      whileHover={{ y: -2 }}
                      className="group relative w-12 h-12 border border-[#C5A572]/30 hover:border-[#C5A572] transition-colors duration-500 flex items-center justify-center overflow-hidden"
                    >
                      <span className="relative z-10 text-[#C5A572] group-hover:text-white transition-colors duration-500">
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

              {/* Testimonial Quote */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="mt-12 p-6 bg-[#C5A572]/5 italic"
              >
                <p className="text-[#5C5C5C] font-light text-sm leading-relaxed">
                  "Working with them was an absolute pleasure. They understood our vision perfectly and delivered beyond expectations."
                </p>
                <p className="text-[#1C1C1C] text-sm mt-4 font-serif">
                  — Ali Nurdin, CEO TechStart
                </p>
              </motion.div>
            </motion.div>

            {/* Form - Right Side */}
            <motion.div
              variants={fadeInUp}
              initial="initial"
              whileInView="animate"
              viewport={{ once: true }}
              className="relative"
            >
              {/* Decorative Background */}
              <div className="absolute -right-10 -bottom-10 w-64 h-64 border border-[#C5A572]/20 rounded-full" />
              
              <div className="relative bg-white p-12 shadow-2xl">
                {/* Decorative Header */}
                <div className="absolute top-0 left-0 w-20 h-1 bg-[#C5A572]" />
                
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8 p-6 bg-[#C5A572]/10 border border-[#C5A572]"
                  >
                    <div className="flex items-center gap-4">
                      <div>
                        <p className="font-serif text-lg text-[#1C1C1C] mb-1">Thank you for reaching out!</p>
                        <p className="text-sm text-[#5C5C5C] font-light">We'll respond within 24-48 hours.</p>
                      </div>
                    </div>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Name Field */}
                  <div className="relative">
                    <label 
                      htmlFor="name" 
                      className={`absolute left-0 transition-all duration-300 ${
                        focusedField === 'name' || formData.name
                          ? '-top-6 text-xs text-[#C5A572]'
                          : 'top-3 text-[#5C5C5C]'
                      }`}
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('name')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className="w-full px-0 py-3 bg-transparent border-b-2 border-[#E5D4B3] focus:border-[#C5A572] outline-none transition-colors text-[#1C1C1C] font-light"
                    />
                  </div>

                  {/* Email Field */}
                  <div className="relative">
                    <label 
                      htmlFor="email" 
                      className={`absolute left-0 transition-all duration-300 ${
                        focusedField === 'email' || formData.email
                          ? '-top-6 text-xs text-[#C5A572]'
                          : 'top-3 text-[#5C5C5C]'
                      }`}
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      required
                      className="w-full px-0 py-3 bg-transparent border-b-2 border-[#E5D4B3] focus:border-[#C5A572] outline-none transition-colors text-[#1C1C1C] font-light"
                    />
                  </div>

                  {/* Company & Phone Row */}
                  <div className="grid grid-cols-2 gap-6">
                    <div className="relative">
                      <label 
                        htmlFor="company" 
                        className={`absolute left-0 transition-all duration-300 ${
                          focusedField === 'company' || formData.company
                            ? '-top-6 text-xs text-[#C5A572]'
                            : 'top-3 text-[#5C5C5C]'
                        }`}
                      >
                        Company
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('company')}
                        onBlur={() => setFocusedField(null)}
                        className="w-full px-0 py-3 bg-transparent border-b-2 border-[#E5D4B3] focus:border-[#C5A572] outline-none transition-colors text-[#1C1C1C] font-light"
                      />
                    </div>

                    <div className="relative">
                      <label 
                        htmlFor="phone" 
                        className={`absolute left-0 transition-all duration-300 ${
                          focusedField === 'phone' || formData.phone
                            ? '-top-6 text-xs text-[#C5A572]'
                            : 'top-3 text-[#5C5C5C]'
                        }`}
                      >
                        Phone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        onFocus={() => setFocusedField('phone')}
                        onBlur={() => setFocusedField(null)}
                        className="w-full px-0 py-3 bg-transparent border-b-2 border-[#E5D4B3] focus:border-[#C5A572] outline-none transition-colors text-[#1C1C1C] font-light"
                      />
                    </div>
                  </div>

                  {/* Budget Selection */}
                  <div className="relative">
                    <label className="block text-sm text-[#5C5C5C] mb-3">Project Budget</label>
                    <div className="grid grid-cols-2 gap-3">
                      {budgetOptions.map((option) => (
                        <label
                          key={option}
                          className={`relative flex items-center justify-center px-4 py-3 border cursor-pointer transition-all duration-300 ${
                            formData.budget === option
                              ? 'border-[#C5A572] bg-[#C5A572]/5'
                              : 'border-[#E5D4B3] hover:border-[#C5A572]'
                          }`}
                        >
                          <input
                            type="radio"
                            name="budget"
                            value={option}
                            checked={formData.budget === option}
                            onChange={handleChange}
                            className="sr-only"
                          />
                          <span className={`text-sm font-light ${
                            formData.budget === option ? 'text-[#C5A572]' : 'text-[#5C5C5C]'
                          }`}>
                            {option}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Message Field */}
                  <div className="relative">
                    <label 
                      htmlFor="message" 
                      className={`absolute left-0 transition-all duration-300 ${
                        focusedField === 'message' || formData.message
                          ? '-top-6 text-xs text-[#C5A572]'
                          : 'top-3 text-[#5C5C5C]'
                      }`}
                    >
                      Tell us about your project *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                      required
                      rows="4"
                      className="w-full px-0 py-3 bg-transparent border-b-2 border-[#E5D4B3] focus:border-[#C5A572] outline-none transition-colors text-[#1C1C1C] font-light resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="group relative w-full py-5 bg-[#1C1C1C] text-white font-light tracking-wide overflow-hidden disabled:opacity-50 mt-8"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {loading ? (
                        <>
                          <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <span className="text-xl group-hover:translate-x-2 transition-transform">→</span>
                        </>
                      )}
                    </span>
                    <motion.div
                      className="absolute inset-0 bg-[#C5A572]"
                      initial={{ x: '100%' }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                    />
                  </motion.button>

                  {/* Privacy Note */}
                  <p className="text-xs text-[#8C8C8C] text-center mt-6 font-light">
                    By submitting this form, you agree to our privacy policy and consent to being contacted.
                  </p>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

     

      {/* FAQ Section - Quick Answers */}
      <section className="py-32 bg-[#FAF9F7]">
        <div className="container-max max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="text-[#C5A572] text-xs tracking-[0.3em] uppercase mb-4 block">
              Quick Answers
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1C1C1C] mb-6">
              Frequently asked
              <span className="block text-[#C5A572] font-light italic mt-2">questions</span>
            </h2>
            <div className="w-24 h-px bg-[#C5A572] mx-auto" />
          </motion.div>

          <div className="space-y-4">
            {[
              {
                q: "What is your typical project timeline?",
                a: "Project timelines vary depending on scope and complexity. A typical website takes 8-12 weeks, while more complex applications can take 3-6 months."
              },
              {
                q: "How do you charge for projects?",
                a: "We offer flexible pricing models including fixed-price for well-defined projects and hourly rates for ongoing work. Each project is customized to client needs."
              },
              {
                q: "Do you offer ongoing support?",
                a: "Yes, we provide maintenance and support packages to ensure your digital products continue performing optimally after launch."
              },
              {
                q: "Can you work with our existing team?",
                a: "Absolutely. We frequently collaborate with in-house teams, agencies, and other partners to deliver the best results."
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group bg-white p-6 hover:shadow-lg transition-all duration-500 cursor-pointer"
              >
                <div className="flex justify-between items-center">
                  <h3 className="font-serif text-lg text-[#1C1C1C] group-hover:text-[#C5A572] transition-colors">
                    {item.q}
                  </h3>
                  <span className="text-2xl text-[#C5A572] group-hover:rotate-180 transition-transform duration-500">
                    ↓
                  </span>
                </div>
                <p className="text-[#5C5C5C] text-sm font-light mt-4 leading-relaxed">
                  {item.a}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-[#1C1C1C] relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('/pattern.png')] opacity-5" />
          <div className="absolute top-20 right-20 w-96 h-96 border border-[#C5A572]/20 rounded-full animate-spin-slow" />
          <div className="absolute bottom-20 left-20 w-96 h-96 border border-[#C5A572]/20 rounded-full animate-spin-slow" />
        </div>

        <div className="container-max relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-[#C5A572] text-xs tracking-[0.3em] uppercase mb-4 block">
              Start Your Journey
            </span>
            
            <h2 className="font-serif text-4xl md:text-6xl text-white mb-8">
              Ready to transform
              <span className="block text-[#C5A572] font-light italic mt-4">your digital presence?</span>
            </h2>
            
            <div className="w-24 h-px bg-[#C5A572] mx-auto mb-8" />
            
            <p className="text-[#E5D4B3] text-lg mb-12 max-w-2xl mx-auto font-light">
              Let's schedule a call to discuss your vision and how we can help bring it to life.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link 
                  href="tel:+15551234567" 
                  className="group relative inline-flex items-center justify-center px-12 py-5 border border-[#C5A572] text-white text-lg font-light tracking-wide overflow-hidden"
                >
                  <span className="relative z-10">Call Us Now</span>
                  <motion.div
                    className="absolute inset-0 bg-[#C5A572]"
                    initial={{ x: '100%' }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.5 }}
                  />
                </Link>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link 
                  href="mailto:hello@studio.com" 
                  className="group relative inline-flex items-center justify-center px-12 py-5 bg-[#C5A572] text-[#1C1C1C] text-lg font-light tracking-wide overflow-hidden"
                >
                  <span className="relative z-10">Email Us</span>
                  <motion.div
                    className="absolute inset-0 bg-white"
                    initial={{ x: '100%' }}
                    whileHover={{ x: 0 }}
                    transition={{ duration: 0.5 }}
                  />
                </Link>
              </motion.div>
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
      `}</style>
    </div>
  );
}