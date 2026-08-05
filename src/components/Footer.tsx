"use client";

import React from 'react';
import { ArrowUp, Send } from 'lucide-react';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-charcoal-950 text-white pt-16 sm:pt-20 pb-10 sm:pb-12 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 md:px-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-10 sm:gap-12 pb-12 sm:pb-16 border-b border-white/10">
          {/* Brand Info */}
          <div className="sm:col-span-2 md:col-span-5 space-y-4">
            <a href="#hero" className="inline-block">
              <span className="font-serif text-2xl sm:text-3xl tracking-wider uppercase font-light text-white block">
                ATELIER VALLON
              </span>
              <span className="text-[10px] tracking-ultra uppercase text-gold-300">
                Architecture & Interior Design Studio
              </span>
            </a>
            <p className="text-xs sm:text-sm text-alabaster-300/70 font-light leading-relaxed max-w-sm">
              Crafting architectural sanctuaries and human-centric commercial spaces across North America, Europe, and Asia. Understated luxury, spatial harmony, and material authenticity.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs uppercase tracking-widest text-gold-400 font-semibold mb-2">
              Navigation
            </p>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-y-2.5 gap-x-4 text-sm sm:text-xs text-alabaster-200/80 font-light">
              <li><a href="#about" className="hover:text-gold-300 transition-colors py-1 inline-block">About Studio</a></li>
              <li><a href="#portfolio" className="hover:text-gold-300 transition-colors py-1 inline-block">Selected Portfolio</a></li>
              <li><a href="#services" className="hover:text-gold-300 transition-colors py-1 inline-block">Architectural Services</a></li>
              <li><a href="#process" className="hover:text-gold-300 transition-colors py-1 inline-block">Our 4-Step Process</a></li>
              <li><a href="#estimator" className="hover:text-gold-300 transition-colors py-1 inline-block">Project Estimator</a></li>
              <li><a href="#contact" className="hover:text-gold-300 transition-colors py-1 inline-block">Private Inquiries</a></li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="sm:col-span-2 md:col-span-4 space-y-4">
            <p className="text-xs uppercase tracking-widest text-gold-400 font-semibold mb-2">
              Architectural Gazette
            </p>
            <p className="text-xs sm:text-sm text-alabaster-300/70 font-light">
              Receive quarterly design monographs, material studies, and newly completed case studies.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="flex">
              <input
                type="email"
                placeholder="Enter your email address"
                className="w-full p-3 sm:p-3.5 bg-white/5 border border-white/20 text-sm sm:text-xs text-white placeholder-white/40 focus:outline-none focus:border-gold-400"
              />
              <button
                type="submit"
                className="px-5 sm:px-4 bg-gold-400 text-charcoal-900 hover:bg-gold-300 transition-colors flex items-center justify-center"
                aria-label="Subscribe"
              >
                <Send className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between text-xs sm:text-xs text-alabaster-300/50 gap-4">
          <p className="text-center sm:text-left">© {new Date().getFullYear()} ATELIER VALLON. All architectural rights reserved.</p>
          
          <div className="flex items-center space-x-4 sm:space-x-6">
            <span>New York • London • Zurich</span>
            <button
              onClick={scrollToTop}
              className="p-2.5 border border-white/20 text-white hover:border-gold-300 hover:text-gold-300 transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
