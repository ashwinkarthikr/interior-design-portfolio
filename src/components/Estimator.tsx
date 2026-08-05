"use client";

import React, { useState } from 'react';
import { Home, Building2, Calculator, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

export const Estimator = () => {
  const [projectType, setProjectType] = useState<'home' | 'building'>('home');
  const [sqFt, setSqFt] = useState<number>(3500);
  const [finishTier, setFinishTier] = useState<'executive' | 'custom' | 'bespoke'>('custom');

  // Calculation logic
  const getRatePerSqFt = () => {
    let baseRate = projectType === 'home' ? 85 : 70;
    if (finishTier === 'custom') baseRate *= 1.4;
    if (finishTier === 'bespoke') baseRate *= 1.95;
    return baseRate;
  };

  const estimatedMin = Math.round(sqFt * getRatePerSqFt());
  const estimatedMax = Math.round(estimatedMin * 1.25);

  const getTimeline = () => {
    if (sqFt < 3000) return "4 - 6 Months";
    if (sqFt < 8000) return "7 - 10 Months";
    return "11 - 16 Months";
  };

  return (
    <section id="estimator" className="py-24 md:py-32 bg-alabaster-200 text-charcoal-800 relative border-t border-sand-300">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-ultra text-gold-500 font-semibold mb-3 block">
            Interactive Investment Planning
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-charcoal-900 tracking-tight">
            Project Scope & Budget Estimator
          </h2>
          <p className="mt-4 text-sm text-charcoal-500 font-light leading-relaxed">
            Configure your space parameters to receive an instant preliminary estimation for architectural design and turnkey fit-out execution.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Column */}
          <div className="lg:col-span-7 bg-white p-8 md:p-10 border border-sand-300 shadow-sm space-y-8">
            {/* Step 1: Project Type */}
            <div>
              <label className="text-xs uppercase tracking-widest text-gold-600 font-semibold mb-3 block">
                1. Select Property Type
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={() => setProjectType('home')}
                  className={`p-4 sm:p-5 text-left border flex items-center space-x-4 transition-all ${
                    projectType === 'home'
                      ? 'border-gold-500 bg-gold-100/50 shadow-sm'
                      : 'border-sand-300 hover:border-sand-400'
                  }`}
                >
                  <Home className={`w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0 ${projectType === 'home' ? 'text-gold-600' : 'text-charcoal-500'}`} />
                  <div>
                    <p className="font-serif text-base sm:text-lg text-charcoal-900 font-normal">Residential Home</p>
                    <p className="text-[11px] text-charcoal-500">Villa, Penthouse, Townhouse</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setProjectType('building')}
                  className={`p-4 sm:p-5 text-left border flex items-center space-x-4 transition-all ${
                    projectType === 'building'
                      ? 'border-gold-500 bg-gold-100/50 shadow-sm'
                      : 'border-sand-300 hover:border-sand-400'
                  }`}
                >
                  <Building2 className={`w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0 ${projectType === 'building' ? 'text-gold-600' : 'text-charcoal-500'}`} />
                  <div>
                    <p className="font-serif text-base sm:text-lg text-charcoal-900 font-normal">Commercial Space</p>
                    <p className="text-[11px] text-charcoal-500">HQ Office, Hotel, Retail, Lobby</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Step 2: Area Slider */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <label className="text-xs uppercase tracking-widest text-gold-600 font-semibold">
                  2. Select Total Area (Square Feet)
                </label>
                <span className="font-serif text-xl font-normal text-charcoal-900">
                  {sqFt.toLocaleString('en-US')} sq.ft
                </span>
              </div>

              <input
                type="range"
                min={1000}
                max={25000}
                step={500}
                value={sqFt}
                onChange={(e) => setSqFt(Number(e.target.value))}
                className="w-full h-2 bg-sand-200 accent-gold-500 rounded-lg cursor-pointer"
              />

              <div className="flex justify-between text-[10px] sm:text-[11px] text-charcoal-400 mt-2">
                <span>1,000 sq.ft</span>
                <span className="hidden sm:inline">10,000 sq.ft</span>
                <span>25,000+ sq.ft</span>
              </div>
            </div>

            {/* Step 3: Finish Tier */}
            <div>
              <label className="text-xs uppercase tracking-widest text-gold-600 font-semibold mb-3 block">
                3. Desired Finish & Architectural Tier
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => setFinishTier('executive')}
                  className={`p-4 text-center border text-xs transition-all ${
                    finishTier === 'executive'
                      ? 'border-gold-500 bg-gold-100/50 font-semibold text-charcoal-900'
                      : 'border-sand-300 text-charcoal-600 hover:border-sand-400'
                  }`}
                >
                  <p className="font-serif text-base mb-1">Executive</p>
                  <p className="text-[10px] text-charcoal-500">Premium Finishes</p>
                </button>

                <button
                  type="button"
                  onClick={() => setFinishTier('custom')}
                  className={`p-4 text-center border text-xs transition-all ${
                    finishTier === 'custom'
                      ? 'border-gold-500 bg-gold-100/50 font-semibold text-charcoal-900'
                      : 'border-sand-300 text-charcoal-600 hover:border-sand-400'
                  }`}
                >
                  <p className="font-serif text-base mb-1">High-End Custom</p>
                  <p className="text-[10px] text-charcoal-500">Bespoke Millwork & Stone</p>
                </button>

                <button
                  type="button"
                  onClick={() => setFinishTier('bespoke')}
                  className={`p-4 text-center border text-xs transition-all ${
                    finishTier === 'bespoke'
                      ? 'border-gold-500 bg-gold-100/50 font-semibold text-charcoal-900'
                      : 'border-sand-300 text-charcoal-600 hover:border-sand-400'
                  }`}
                >
                  <p className="font-serif text-base mb-1">Landmark Bespoke</p>
                  <p className="text-[10px] text-charcoal-500">Artisan Sourced & Rare</p>
                </button>
              </div>
            </div>
          </div>

          {/* Output Card Column */}
          <div className="lg:col-span-5 bg-charcoal-900 text-white p-8 md:p-10 border border-white/10 shadow-2xl flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center space-x-2 text-xs uppercase tracking-ultra text-gold-300 mb-4">
                <Calculator className="w-4 h-4" />
                <span>Estimated Architectural Investment</span>
              </div>

              <div className="my-6 pb-6 border-b border-white/15">
                <p className="text-xs text-alabaster-300/70 uppercase tracking-widest">Target Budget Range</p>
                <h3 className="font-serif text-2xl sm:text-3xl md:text-5xl font-light text-gold-300 mt-2">
                  ${estimatedMin.toLocaleString('en-US')} – ${estimatedMax.toLocaleString('en-US')}
                </h3>
                <p className="text-[11px] text-white/50 mt-1">Includes interior architecture, spatial planning, FF&E specification, and turnkey installation supervision.</p>
              </div>

              <div className="space-y-4 text-xs">
                <div className="flex justify-between py-2 border-b border-white/10">
                  <span className="text-white/60">Estimated Project Timeline:</span>
                  <span className="font-semibold text-white">{getTimeline()}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-white/10">
                  <span className="text-white/60">Selected Scope:</span>
                  <span className="font-semibold text-white capitalize">{projectType} • {sqFt.toLocaleString('en-US')} sq.ft</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-white/60">Finish Tier:</span>
                  <span className="font-semibold text-white capitalize">{finishTier} Architecture</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/15">
              <a
                href="#contact"
                className="w-full inline-flex justify-center items-center space-x-3 text-xs uppercase tracking-widest px-6 py-4 bg-gold-400 text-charcoal-900 font-semibold hover:bg-gold-300 transition-colors"
              >
                <span>Book Consultation With This Estimate</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
