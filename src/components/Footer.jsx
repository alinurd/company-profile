'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1C1C1C] text-white">
      <div className="container-max py-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="inline-block mb-8 group">
              <span className="font-serif text-3xl font-light tracking-[-0.02em]">
                Studio
                <span className="text-[#C5A572] font-normal italic">.M</span>
              </span>
              <span className="block w-0 h-px bg-[#C5A572] group-hover:w-full transition-all duration-700 mt-2" />
            </Link>
            <p className="text-[#8C8C8C] text-sm leading-relaxed max-w-sm font-light">
              Creating distinctive digital experiences for visionary brands. Based in San Francisco, working worldwide.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4 mt-12">
              {['TW', 'LI', 'IG'].map((social, index) => (
                <a
                  key={index}
                  href="#"
                  className="group relative w-12 h-12 border border-[#C5A572] border-opacity-20 overflow-hidden"
                >
                  <span className="absolute inset-0 flex items-center justify-center text-xs tracking-wider text-[#C5A572] group-hover:text-white transition-colors duration-500 z-10">
                    {social}
                  </span>
                  <motion.div
                    className="absolute inset-0 bg-[#C5A572]"
                    initial={{ y: '100%' }}
                    whileHover={{ y: 0 }}
                    transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg text-[#C5A572] mb-8">Explore</h4>
            <ul className="space-y-4">
              {['Services', 'Work', 'Blog', 'About'].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase()}`}
                    className="text-sm text-[#8C8C8C] hover:text-[#C5A572] transition-colors duration-500 font-light"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg text-[#C5A572] mb-8">Connect</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:hello@studio.com"
                  className="text-sm text-[#8C8C8C] hover:text-[#C5A572] transition-colors duration-500 font-light"
                >
                  alinrdn@studio.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+15551234567"
                  className="text-sm text-[#8C8C8C] hover:text-[#C5A572] transition-colors duration-500 font-light"
                >
                  +62 123-456-789
                </a>
              </li>
              <li className="text-sm text-[#8C8C8C] font-light">
                Bogor-West java, INA
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-24 pt-8 border-t border-[#C5A572] border-opacity-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#5C5C5C] font-light">
            © {currentYear} Studio.M. All rights reserved.
          </p>
          <div className="flex gap-8">
            <Link href="/privacy" className="text-xs text-[#5C5C5C] hover:text-[#C5A572] transition-colors duration-500 font-light">
              Privacy
            </Link>
            <Link href="/terms" className="text-xs text-[#5C5C5C] hover:text-[#C5A572] transition-colors duration-500 font-light">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}