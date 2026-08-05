"use client";

import React, { useState } from 'react';
import { SERVICES } from '../data/portfolioData';
import { Home, Building2, Layout, Eye, CheckCircle2, Armchair, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';

export const Services = () => {
  const [expandedService, setExpandedService] = useState<string | null>("residential-interiors");

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Home': return <Home className="w-6 h-6 text-gold-500" />;
      case 'Building2': return <Building2 className="w-6 h-6 text-gold-500" />;
      case 'Layout': return <Layout className="w-6 h-6 text-gold-500" />;
      case 'Eye': return <Eye className="w-6 h-6 text-gold-500" />;
      case 'CheckCircle2': return <CheckCircle2 className="w-6 h-6 text-gold-500" />;
      case 'Armchair': return <Armchair className="w-6 h-6 text-gold-500" />;
      default: return <Home className="w-6 h-6 text-gold-500" />;
    }
  };

  const toggleExpand = (id: string) => {
    setExpandedService(expandedService === id ? null : id);
  };

  return (
    <section id="services" className="py-24 md:py-32 bg-alabaster-200 text-charcoal-800 relative border-t border-sand-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 pb-8 border-b border-sand-300">
          <div>
            <span className="text-xs uppercase tracking-ultra text-gold-500 font-semibold mb-3 block">
              Architectural Services
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-charcoal-900 tracking-tight">
              Bespoke Interior & Spatial Solutions <br className="hidden md:inline" />
              <span className="italic font-normal text-gold-600">for Homes & Commercial Buildings.</span>
            </h2>
          </div>
          <p className="mt-4 md:mt-0 text-sm text-charcoal-500 max-w-md font-light leading-relaxed">
            From initial spatial blueprints to white-glove turnkey installation, we deliver master-crafted architectural solutions tailored for private individuals and corporate entities.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => {
            const isExpanded = expandedService === service.id;
            return (
              <div
                key={service.id}
                className={`bg-white border transition-all duration-300 flex flex-col justify-between p-8 ${
                  isExpanded ? 'border-gold-400 shadow-luxury' : 'border-sand-300 hover:border-gold-300'
                }`}
              >
                <div>
                  <div className="p-3 bg-alabaster-200 border border-sand-200 w-fit mb-6">
                    {getServiceIcon(service.iconName)}
                  </div>

                  <h3 className="font-serif text-2xl font-normal text-charcoal-900 mb-3">
                    {service.title}
                  </h3>

                  <p className="text-xs text-charcoal-500 font-light leading-relaxed mb-6">
                    {service.shortDesc}
                  </p>
                </div>

                <div>
                  {/* Expandable Deliverables */}
                  {isExpanded && (
                    <div className="pt-4 border-t border-sand-200 space-y-3 mb-6 animate-fade-in text-xs">
                      <p className="uppercase tracking-widest text-[10px] text-gold-600 font-semibold">Key Deliverables:</p>
                      {service.deliverables.map((item, idx) => (
                        <div key={idx} className="flex items-start space-x-2 text-charcoal-700">
                          <CheckCircle2 className="w-3.5 h-3.5 text-gold-500 mt-0.5 flex-shrink-0" />
                          <span>{item}</span>
                        </div>
                      ))}
                      <div className="mt-3 p-3 bg-sand-100/70 border border-sand-200 text-[11px] text-charcoal-600 italic">
                        <strong>Ideal For:</strong> {service.idealFor}
                      </div>
                    </div>
                  )}

                  <button
                    onClick={() => toggleExpand(service.id)}
                    className="w-full flex items-center justify-between pt-4 border-t border-sand-200 text-xs font-semibold uppercase tracking-widest text-charcoal-800 hover:text-gold-600 transition-colors"
                  >
                    <span>{isExpanded ? 'Hide Details' : 'View Scope & Deliverables'}</span>
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-16 p-8 md:p-12 bg-charcoal-900 text-white flex flex-col md:flex-row items-center justify-between gap-8 border border-white/10 shadow-2xl">
          <div>
            <span className="text-[10px] uppercase tracking-ultra text-gold-300 block mb-2 font-semibold">
              Tailored Architectural Practice
            </span>
            <h3 className="font-serif text-2xl md:text-3xl font-light">
              Have a unique residential or commercial space in mind?
            </h3>
            <p className="text-xs md:text-sm text-alabaster-300/80 font-light mt-1">
              We offer bespoke spatial consultations tailored to your timeline and budget parameters.
            </p>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center space-x-3 text-xs uppercase tracking-widest px-8 py-4 bg-gold-400 text-charcoal-900 font-semibold hover:bg-gold-300 transition-all flex-shrink-0"
          >
            <span>Request Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
