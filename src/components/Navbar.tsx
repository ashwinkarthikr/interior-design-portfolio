"use client";

import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Phone, Mail } from 'lucide-react';

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Section highlight logic
      const sections = ['hero', 'about', 'portfolio', 'services', 'process', 'testimonials', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Services', href: '#services' },
    { name: 'Process', href: '#process' },
    { name: 'Estimator', href: '#estimator' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'glass-nav py-4 shadow-sm border-b border-sand-200/60'
            : 'bg-gradient-to-b from-charcoal-900/60 via-charcoal-900/20 to-transparent py-6 text-white'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="group flex flex-col">
            <span className={`font-serif text-2xl md:text-3xl tracking-wider uppercase font-light transition-colors ${scrolled ? 'text-charcoal-800' : 'text-white'}`}>
              ATELIER VALLON
            </span>
            <span className={`text-[10px] tracking-ultra uppercase transition-colors ${scrolled ? 'text-gold-500' : 'text-gold-300'}`}>
              Architecture & Interiors
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-xs uppercase tracking-widest font-medium transition-all duration-300 relative py-1 ${
                    scrolled
                      ? isActive
                        ? 'text-gold-500 font-semibold'
                        : 'text-charcoal-700 hover:text-gold-500'
                      : isActive
                      ? 'text-gold-300 font-semibold'
                      : 'text-alabaster-200/90 hover:text-white'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-gold-400 animate-fade-in" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* CTA Action */}
          <div className="hidden lg:flex items-center space-x-6">
            <a
              href="#contact"
              className={`inline-flex items-center space-x-2 text-xs uppercase tracking-widest px-5 py-2.5 rounded-none transition-all duration-300 border ${
                scrolled
                  ? 'border-charcoal-800 text-charcoal-800 hover:bg-charcoal-800 hover:text-white'
                  : 'border-white/40 text-white hover:border-gold-300 hover:text-gold-300 bg-white/5 backdrop-blur-sm'
              }`}
            >
              <span>Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-2 focus:outline-none ${scrolled ? 'text-charcoal-800' : 'text-white'}`}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-charcoal-900/95 backdrop-blur-xl flex flex-col justify-between p-8 text-white animate-fade-in">
          <div className="flex justify-between items-center border-b border-white/10 pb-6">
            <div className="flex flex-col">
              <span className="font-serif text-2xl tracking-wider uppercase font-light text-white">
                ATELIER VALLON
              </span>
              <span className="text-[10px] tracking-ultra uppercase text-gold-300">
                Architecture & Interiors
              </span>
            </div>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-white/80 hover:text-white"
            >
              <X className="w-7 h-7" />
            </button>
          </div>

          <div className="flex flex-col space-y-6 my-auto text-left">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-serif text-3xl text-alabaster-100 hover:text-gold-300 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="border-t border-white/10 pt-6 space-y-4">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex justify-center items-center space-x-2 text-xs uppercase tracking-widest px-6 py-3.5 bg-gold-400 text-charcoal-900 font-semibold"
            >
              <span>Book Consultation</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <div className="flex justify-between text-xs text-white/60 pt-2">
              <span className="flex items-center space-x-1"><Mail className="w-3.5 h-3.5 mr-1" /> contact@ateliervallon.com</span>
              <span className="flex items-center space-x-1"><Phone className="w-3.5 h-3.5 mr-1" /> +1 (212) 555-0192</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
