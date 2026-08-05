"use client";

import React, { useState } from 'react';
import { Home, Building2, Award, Sparkles, CheckCircle2 } from 'lucide-react';

export const About = () => {
  const [activeTab, setActiveTab] = useState<'residential' | 'commercial'>('residential');

  return (
    <section id="about" className="py-24 md:py-32 bg-alabaster-200 text-charcoal-800 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-sand-300">
          <div>
            <span className="text-xs uppercase tracking-ultra text-gold-500 font-semibold mb-3 block">
              About The Studio
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-charcoal-900 tracking-tight">
              Designing with quiet restraint <br className="hidden md:inline" />
              <span className="italic font-normal text-gold-600">& uncompromising precision.</span>
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-sm text-charcoal-500 max-w-md font-light leading-relaxed">
            Founded in 2009, Atelier Vallon is an award-winning international architecture and interior design practice based in New York, London, and Zurich.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Designer / Studio Editorial Imagery */}
          <div className="lg:col-span-5 relative">
            <div className="relative z-10 aspect-[3/4] overflow-hidden shadow-luxury">
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=85"
                alt="Lead Principal Architect Victoria Vallon"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="font-serif text-xl font-light">Victoria Vallon</p>
                <p className="text-xs uppercase tracking-wider text-gold-300 font-light">Founder & Principal Design Director</p>
              </div>
            </div>

            {/* Decorative background accent box */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border border-gold-400/40 -z-0 hidden sm:block" />

            <div className="mt-6 p-6 glass-card border border-sand-300 flex items-center space-x-4">
              <div className="p-3 bg-gold-100 text-gold-600 rounded-none">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-charcoal-900">Featured In Architectural Digest</p>
                <p className="text-xs text-charcoal-500">Recognized among the world's top 100 interior architecture studios.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Studio Philosophy & Dual Focus */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h3 className="font-serif text-2xl md:text-3xl text-charcoal-900 font-light mb-4">
                Architecture and interiors should feel like an organic extension of their environment.
              </h3>
              <p className="text-sm md:text-base text-charcoal-600 leading-relaxed font-light mb-6">
                We believe true luxury is understated. It is experienced in the tactile richness of hand-finished plaster, the silent acoustic harmony of a room, and the intuitive flow between interior volumes and exterior natural light.
              </p>
            </div>

            {/* Dual Expertise Toggle Tabs (Homes vs Buildings) */}
            <div className="border border-sand-300 p-2 bg-white/60">
              <div className="grid grid-cols-2 gap-1.5 sm:gap-2 mb-4">
                <button
                  onClick={() => setActiveTab('residential')}
                  className={`flex items-center justify-center space-x-1.5 sm:space-x-2 py-2.5 sm:py-3 text-[10px] sm:text-xs uppercase tracking-widest transition-all ${
                    activeTab === 'residential'
                      ? 'bg-charcoal-800 text-white font-semibold shadow'
                      : 'bg-transparent text-charcoal-600 hover:text-charcoal-900'
                  }`}
                >
                  <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>Residential</span>
                </button>

                <button
                  onClick={() => setActiveTab('commercial')}
                  className={`flex items-center justify-center space-x-1.5 sm:space-x-2 py-2.5 sm:py-3 text-[10px] sm:text-xs uppercase tracking-widest transition-all ${
                    activeTab === 'commercial'
                      ? 'bg-charcoal-800 text-white font-semibold shadow'
                      : 'bg-transparent text-charcoal-600 hover:text-charcoal-900'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span>Commercial</span>
                </button>
              </div>

              {/* Tab Content */}
              <div className="p-4 bg-alabaster-100/80 border border-sand-200">
                {activeTab === 'residential' ? (
                  <div className="space-y-3 animate-fade-in">
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
                      <p className="text-xs md:text-sm text-charcoal-700">
                        <strong className="font-semibold text-charcoal-900">Custom Estates & Penthouses:</strong> Bespoke layouts tailored to family rituals, private wellness retreats, and intimate entertaining salons.
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
                      <p className="text-xs md:text-sm text-charcoal-700">
                        <strong className="font-semibold text-charcoal-900">Bespoke Millwork & Joinery:</strong> Hand-crafted kitchen architecture, custom dressing rooms, and rare marble stone detailing.
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
                      <p className="text-xs md:text-sm text-charcoal-700">
                        <strong className="font-semibold text-charcoal-900">Holistic Living:</strong> Seamless transition between master suites, living rooms, outdoor terraces, and private pools.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3 animate-fade-in">
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
                      <p className="text-xs md:text-sm text-charcoal-700">
                        <strong className="font-semibold text-charcoal-900">Corporate Global HQ:</strong> Executive boardrooms, quiet focus suites, and human-centric collaborative lounge floors.
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
                      <p className="text-xs md:text-sm text-charcoal-700">
                        <strong className="font-semibold text-charcoal-900">Hospitality & Boutique Hotels:</strong> Immersive double-height lobbies, suite interiors, fine dining restaurants, and executive bars.
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <CheckCircle2 className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
                      <p className="text-xs md:text-sm text-charcoal-700">
                        <strong className="font-semibold text-charcoal-900">Retail Flagships & Lobbies:</strong> Gallery-like retail storefronts and multi-family residential tower entrance halls.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Design Principles Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-4">
              <div className="border-l-2 border-gold-400 pl-4">
                <p className="font-serif text-base sm:text-lg font-normal text-charcoal-900">Material Authenticity</p>
                <p className="text-xs text-charcoal-500 mt-1">Honoring natural unpolished stone, patinated metals, and warm European oak.</p>
              </div>
              <div className="border-l-2 border-gold-400 pl-4">
                <p className="font-serif text-base sm:text-lg font-normal text-charcoal-900">Acoustic & Illumination</p>
                <p className="text-xs text-charcoal-500 mt-1">Engineered acoustic warmth and layered circadian ambient light design.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
