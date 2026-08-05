"use client";

import React from 'react';
import { PRESS_ITEMS } from '../data/portfolioData';
import { Award, BookOpen } from 'lucide-react';

export const PressAwards = () => {
  return (
    <section className="py-16 bg-charcoal-900 text-white border-t border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center space-x-3 text-gold-300">
            <Award className="w-6 h-6" />
            <span className="text-xs uppercase tracking-ultra font-semibold">Featured Press & Recognition</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 w-full md:w-auto">
            {PRESS_ITEMS.map((item, idx) => (
              <div key={idx} className="border-l border-white/20 pl-4 py-1">
                <p className="font-serif text-lg text-alabaster-50 font-normal">{item.title}</p>
                <p className="text-[11px] text-alabaster-300/70 font-light mt-0.5">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
