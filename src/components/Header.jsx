'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'Blog', href: '/blog' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
      isScrolled 
        ? 'bg-white/95 backdrop-blur-md shadow-luxury py-2' 
        : 'bg-transparent py-4'
    }`}>
      {/* Decorative Line - Muncul saat scroll */}
      <motion.div 
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C5A572] to-transparent"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ 
          scaleX: isScrolled ? 1 : 0,
          opacity: isScrolled ? 0.3 : 0
        }}
        transition={{ duration: 0.5 }}
      />

      <nav className="container-max">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="relative group">
            <span className={`font-serif text-3xl font-light tracking-[-0.02em] transition-colors duration-700 ${
              isScrolled ? 'text-[#1C1C1C]' : 'text-white'
            }`}>
              Studio
              <span className="text-[#C5A572] font-normal italic">.M</span>
            </span>
            <span className="absolute -bottom-2 left-0 w-0 h-px bg-[#C5A572] group-hover:w-full transition-all duration-700" />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-12">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm tracking-wide transition-colors relative group ${
                  pathname === item.href
                    ? isScrolled 
                      ? 'text-[#1C1C1C] font-medium' 
                      : 'text-white font-medium'
                    : isScrolled
                      ? 'text-[#5C5C5C] hover:text-[#1C1C1C]'
                      : 'text-white/80 hover:text-white'
                }`}
              >
                {item.name}
                <span className={`absolute -bottom-1 left-0 w-0 h-px bg-[#C5A572] group-hover:w-full transition-all duration-700 ${
                  pathname === item.href ? 'w-full' : ''
                }`} />
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link
              href="/contact"
              className={`group relative px-8 py-3 text-sm border overflow-hidden transition-all duration-700 ${
                isScrolled 
                  ? 'border-[#1C1C1C] text-[#1C1C1C]' 
                  : 'border-[#C5A572] text-[white]'
              }`}
            >
              <span className="relative z-10 transition-colors duration-500">
                Get in Touch
              </span>
             
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center"
          >
            <div className="relative w-6 h-5">
              <span className={`absolute left-0 w-full h-px transform transition-all duration-500 ${
                isScrolled ? 'bg-[#1C1C1C]' : 'bg-white'
              } ${
                isMobileMenuOpen ? 'top-2 rotate-45' : 'top-0'
              }`} />
              <span className={`absolute left-0 top-2 w-full h-px transition-opacity duration-500 ${
                isScrolled ? 'bg-[#1C1C1C]' : 'bg-white'
              } ${
                isMobileMenuOpen ? 'opacity-0' : 'opacity-100'
              }`} />
              <span className={`absolute left-0 w-full h-px transform transition-all duration-500 ${
                isScrolled ? 'bg-[#1C1C1C]' : 'bg-white'
              } ${
                isMobileMenuOpen ? 'top-2 -rotate-45' : 'top-4'
              }`} />
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={isMobileMenuOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="md:hidden overflow-hidden bg-white"
        >
          <div className="py-8 space-y-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block text-sm tracking-wide transition-colors ${
                  pathname === item.href
                    ? 'text-[#1C1C1C] font-medium'
                    : 'text-[#5C5C5C] hover:text-[#1C1C1C]'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block w-full px-8 py-4 text-sm text-center bg-[#1C1C1C] text-white hover:bg-[#C5A572] transition-colors duration-500"
            >
              Get in Touch
            </Link>
          </div>
        </motion.div>
      </nav>
    </header>
  );
}