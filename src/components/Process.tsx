"use client";

import React, { useState } from 'react';
import { PROCESS_STEPS } from '../data/portfolioData';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export const Process = () => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  return (
    <section id="process" className="py-24 md:py-32 bg-alabaster-100 text-charcoal-800 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-ultra text-gold-500 font-semibold mb-3 block">
            Methodology & Workflow
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-charcoal-900 tracking-tight">
            Our 4-Step Architectural Journey <br className="hidden sm:inline" />
            <span className="italic font-normal text-gold-600">from Concept to Handover.</span>
          </h2>
          <p className="mt-4 text-sm text-charcoal-500 font-light leading-relaxed">
            A transparent, highly disciplined process designed to ensure artistic excellence, structural accuracy, and predictable budget execution.
          </p>
        </div>

        {/* Step Navigation Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {PROCESS_STEPS.map((step, idx) => {
            const isActive = idx === activeStepIndex;
            return (
              <button
                key={step.number}
                onClick={() => setActiveStepIndex(idx)}
                className={`p-6 text-left border transition-all duration-300 relative flex flex-col justify-between ${
                  isActive
                    ? 'bg-charcoal-800 text-white border-charcoal-800 shadow-luxury'
                    : 'bg-white text-charcoal-800 border-sand-300 hover:border-gold-400'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`font-serif text-3xl font-light ${isActive ? 'text-gold-300' : 'text-gold-500'}`}>
                      {step.number}
                    </span>
                    {isActive && (
                      <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse" />
                    )}
                  </div>
                  <h3 className={`font-serif text-xl font-normal ${isActive ? 'text-white' : 'text-charcoal-900'}`}>
                    {step.title}
                  </h3>
                </div>

                <p className={`text-xs mt-3 line-clamp-2 ${isActive ? 'text-alabaster-300/80' : 'text-charcoal-500'}`}>
                  {step.subtitle}
                </p>

                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-1 bg-gold-400" />
                )}
              </button>
            );
          })}
        </div>

        {/* Active Step Detailed Showcase Panel */}
        <div className="bg-white border border-sand-300 p-8 md:p-12 shadow-luxury grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center space-x-3">
              <span className="px-3 py-1 bg-gold-100 text-gold-600 text-xs font-semibold uppercase tracking-widest border border-gold-300">
                Phase {PROCESS_STEPS[activeStepIndex].number} of 04
              </span>
              <span className="text-xs uppercase tracking-wider text-charcoal-500">
                {PROCESS_STEPS[activeStepIndex].subtitle}
              </span>
            </div>

            <h3 className="font-serif text-3xl md:text-4xl text-charcoal-900 font-light">
              {PROCESS_STEPS[activeStepIndex].title}
            </h3>

            <p className="text-sm md:text-base text-charcoal-600 leading-relaxed font-light">
              {PROCESS_STEPS[activeStepIndex].description}
            </p>

            <div className="pt-4 border-t border-sand-200">
              <h4 className="text-xs uppercase tracking-ultra text-gold-600 font-semibold mb-4">
                Phase Deliverables & Milestones:
              </h4>
              <div className="space-y-3">
                {PROCESS_STEPS[activeStepIndex].deliverables.map((item, i) => (
                  <div key={i} className="flex items-start space-x-3 text-xs md:text-sm text-charcoal-800">
                    <CheckCircle2 className="w-4 h-4 text-gold-500 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Image / Phase Visual */}
          <div className="lg:col-span-5 relative aspect-[4/3] overflow-hidden border border-sand-300 shadow-md">
            <img
              src={
                activeStepIndex === 0
                  ? "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85"
                  : activeStepIndex === 1
                  ? "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85"
                  : activeStepIndex === 2
                  ? "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85"
                  : "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=85"
              }
              alt={PROCESS_STEPS[activeStepIndex].title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-charcoal-900/10" />
          </div>
        </div>
      </div>
    </section>
  );
};
