"use client";

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare, Instagram, Share2, Globe, Clock } from 'lucide-react';

export const Contact = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'Home',
    location: '',
    budget: '$100k - $250k',
    message: ''
  });

  const [activeOffice, setActiveOffice] = useState<'ny' | 'london' | 'zurich'>('ny');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        projectType: 'Home',
        location: '',
        budget: '$100k - $250k',
        message: ''
      });
    }, 5000);
  };

  const officeLocations = {
    ny: {
      city: "New York Atelier",
      address: "482 Broome Street, SoHo, NY 10013",
      phone: "+1 (212) 555-0192",
      hours: "Mon – Fri: 9:00 AM – 6:00 PM EST"
    },
    london: {
      city: "London Studio",
      address: "14 Mayfair Place, Mayfair, London W1J 8AJ",
      phone: "+44 20 7946 0912",
      hours: "Mon – Fri: 9:00 AM – 6:00 PM GMT"
    },
    zurich: {
      city: "Zurich Office",
      address: "Bahnhofstrasse 28, 8001 Zürich, Switzerland",
      phone: "+41 44 211 4090",
      hours: "Mon – Fri: 8:30 AM – 5:30 PM CET"
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-alabaster-200 text-charcoal-800 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-sand-300">
          <div>
            <span className="text-xs uppercase tracking-ultra text-gold-500 font-semibold mb-3 block">
              Initiate A Spatial Conversation
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-charcoal-900 tracking-tight">
              Begin Your Architectural Journey.
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-sm text-charcoal-500 max-w-md font-light leading-relaxed">
            Whether inquiring for a private luxury residence or a landmark commercial building project, our senior architectural partners are at your service.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Contact Form Column */}
          <div className="lg:col-span-7 bg-white p-8 md:p-12 border border-sand-300 shadow-luxury">
            <h3 className="font-serif text-2xl font-normal text-charcoal-900 mb-2">
              Private Project Inquiry
            </h3>
            <p className="text-xs text-charcoal-500 mb-8 font-light">
              Please complete the form below. We respond to all formal inquiries within 24 hours.
            </p>

            {formSubmitted ? (
              <div className="p-8 bg-gold-100/60 border border-gold-400 text-center space-y-4 animate-fade-in my-12">
                <CheckCircle2 className="w-12 h-12 text-gold-600 mx-auto" />
                <h4 className="font-serif text-2xl font-normal text-charcoal-900">
                  Inquiry Received
                </h4>
                <p className="text-xs text-charcoal-600 max-w-md mx-auto">
                  Thank you for reaching out to Atelier Vallon. A senior partner will review your project brief and contact you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Project Type Radio Buttons */}
                <div>
                  <label className="text-xs uppercase tracking-widest text-gold-600 font-semibold mb-3 block">
                    Project Category *
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    <label
                      className={`flex items-center justify-center p-3 border text-xs cursor-pointer uppercase tracking-wider transition-all ${
                        formData.projectType === 'Home'
                          ? 'border-gold-500 bg-gold-100/50 font-semibold text-charcoal-900'
                          : 'border-sand-300 text-charcoal-600 hover:border-sand-400'
                      }`}
                    >
                      <input
                        type="radio"
                        name="projectType"
                        value="Home"
                        checked={formData.projectType === 'Home'}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="sr-only"
                      />
                      <span>Residential Home</span>
                    </label>

                    <label
                      className={`flex items-center justify-center p-3 border text-xs cursor-pointer uppercase tracking-wider transition-all ${
                        formData.projectType === 'Building'
                          ? 'border-gold-500 bg-gold-100/50 font-semibold text-charcoal-900'
                          : 'border-sand-300 text-charcoal-600 hover:border-sand-400'
                      }`}
                    >
                      <input
                        type="radio"
                        name="projectType"
                        value="Building"
                        checked={formData.projectType === 'Building'}
                        onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                        className="sr-only"
                      />
                      <span>Commercial Building</span>
                    </label>
                  </div>
                </div>

                {/* Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs text-charcoal-700 font-medium mb-2 block">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Eleanor Sterling"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full p-3.5 bg-alabaster-100 border border-sand-300 text-xs text-charcoal-900 focus:outline-none focus:border-gold-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-charcoal-700 font-medium mb-2 block">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. eleanor@domain.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full p-3.5 bg-alabaster-100 border border-sand-300 text-xs text-charcoal-900 focus:outline-none focus:border-gold-500"
                    />
                  </div>
                </div>

                {/* Phone & Location */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs text-charcoal-700 font-medium mb-2 block">
                      Phone / WhatsApp Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full p-3.5 bg-alabaster-100 border border-sand-300 text-xs text-charcoal-900 focus:outline-none focus:border-gold-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs text-charcoal-700 font-medium mb-2 block">
                      Estimated Investment Budget
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full p-3.5 bg-alabaster-100 border border-sand-300 text-xs text-charcoal-900 focus:outline-none focus:border-gold-500"
                    >
                      <option>$100k – $250k</option>
                      <option>$250k – $500k</option>
                      <option>$500k – $1M+</option>
                      <option>$1M+ (Custom Estate / HQ)</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="text-xs text-charcoal-700 font-medium mb-2 block">
                    Project Summary & Desired Scope *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Describe your vision, site location, target square footage, and key timelines..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full p-3.5 bg-alabaster-100 border border-sand-300 text-xs text-charcoal-900 focus:outline-none focus:border-gold-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex justify-center items-center space-x-3 text-xs uppercase tracking-widest px-8 py-4 bg-charcoal-800 text-white font-semibold hover:bg-gold-500 transition-colors shadow-md"
                >
                  <span>Submit Confidential Inquiry</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

          {/* Direct Communication & Offices Column */}
          <div className="lg:col-span-5 space-y-8">
            {/* Quick Contact Cards */}
            <div className="bg-white p-8 border border-sand-300 shadow-sm space-y-6">
              <h3 className="font-serif text-xl font-normal text-charcoal-900 pb-3 border-b border-sand-200">
                Direct Communication
              </h3>

              <div className="space-y-4 text-xs">
                <a href="mailto:contact@ateliervallon.com" className="flex items-center space-x-4 p-3 hover:bg-gold-100/50 transition-colors border border-transparent hover:border-sand-200">
                  <div className="p-2.5 bg-sand-100 text-gold-600">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase text-charcoal-400">Email Studio</p>
                    <p className="font-semibold text-charcoal-900">contact@ateliervallon.com</p>
                  </div>
                </a>

                <a href="tel:+12125550192" className="flex items-center space-x-4 p-3 hover:bg-gold-100/50 transition-colors border border-transparent hover:border-sand-200">
                  <div className="p-2.5 bg-sand-100 text-gold-600">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase text-charcoal-400">Telephone</p>
                    <p className="font-semibold text-charcoal-900">+1 (212) 555-0192</p>
                  </div>
                </a>

                <a href="https://wa.me/12125550192" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-4 p-3 hover:bg-gold-100/50 transition-colors border border-transparent hover:border-sand-200">
                  <div className="p-2.5 bg-sand-100 text-gold-600">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase text-charcoal-400">Instant Messenger</p>
                    <p className="font-semibold text-charcoal-900">WhatsApp Atelier Channel</p>
                  </div>
                </a>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-sand-200 flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-charcoal-500 font-semibold">Follow Atelier:</span>
                <div className="flex space-x-3 text-charcoal-700">
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 hover:text-gold-600 transition-colors" aria-label="Instagram">
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="p-2 hover:text-gold-600 transition-colors" aria-label="Pinterest">
                    <Share2 className="w-4 h-4" />
                  </a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-2 hover:text-gold-600 transition-colors" aria-label="LinkedIn">
                    <Globe className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* International Office Locations Selector */}
            <div className="bg-charcoal-900 text-white p-8 border border-white/10 shadow-luxury">
              <h3 className="font-serif text-xl font-light text-alabaster-50 mb-4">
                Global Studio Locations
              </h3>

              {/* Office Selector Tabs */}
              <div className="flex border-b border-white/15 mb-6">
                {(['ny', 'london', 'zurich'] as const).map((key) => (
                  <button
                    key={key}
                    onClick={() => setActiveOffice(key)}
                    className={`flex-1 py-2 text-xs uppercase tracking-wider transition-colors border-b-2 ${
                      activeOffice === key
                        ? 'border-gold-400 text-gold-300 font-semibold'
                        : 'border-transparent text-white/50 hover:text-white'
                    }`}
                  >
                    {key === 'ny' ? 'New York' : key === 'london' ? 'London' : 'Zurich'}
                  </button>
                ))}
              </div>

              {/* Active Office Info */}
              <div className="space-y-4 text-xs animate-fade-in">
                <p className="font-serif text-xl text-gold-300 font-light">
                  {officeLocations[activeOffice].city}
                </p>
                <div className="flex items-start space-x-3 text-alabaster-300/80">
                  <MapPin className="w-4 h-4 text-gold-400 flex-shrink-0 mt-0.5" />
                  <span>{officeLocations[activeOffice].address}</span>
                </div>
                <div className="flex items-center space-x-3 text-alabaster-300/80">
                  <Phone className="w-4 h-4 text-gold-400 flex-shrink-0" />
                  <span>{officeLocations[activeOffice].phone}</span>
                </div>
                <div className="flex items-center space-x-3 text-alabaster-300/80">
                  <Clock className="w-4 h-4 text-gold-400 flex-shrink-0" />
                  <span>{officeLocations[activeOffice].hours}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
