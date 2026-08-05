"use client";

import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '../data/portfolioData';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

export const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextTestimonial();
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  const current = TESTIMONIALS[currentIndex];

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-alabaster-100 text-charcoal-800 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-ultra text-gold-500 font-semibold mb-3 block">
            Client Testimonials & Endorsements
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-charcoal-900 tracking-tight">
            Enduring Trust from Private <br className="hidden sm:inline" />
            <span className="italic font-normal text-gold-600">& Corporate Visionaries.</span>
          </h2>
        </div>

        {/* Testimonial Card Slider */}
        <div className="max-w-4xl mx-auto bg-white border border-sand-300 p-8 sm:p-12 md:p-16 shadow-luxury relative">
          <Quote className="w-16 h-16 text-gold-200 absolute top-8 left-8 -z-0 opacity-60" />

          <div className="relative z-10 space-y-8">
            {/* Stars */}
            <div className="flex space-x-1 text-gold-400">
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
              ))}
            </div>

            {/* Quote text */}
            <p className="font-serif text-2xl sm:text-3xl md:text-4xl font-light text-charcoal-900 leading-relaxed italic">
              "{current.quote}"
            </p>

            {/* Author info */}
            <div className="flex items-center justify-between pt-6 border-t border-sand-200 flex-wrap gap-4">
              <div className="flex items-center space-x-4">
                <img
                  src={current.avatar}
                  alt={current.author}
                  className="w-14 h-14 rounded-full object-cover border-2 border-gold-400"
                />
                <div>
                  <h4 className="font-serif text-xl font-normal text-charcoal-900">
                    {current.author}
                  </h4>
                  <p className="text-xs text-charcoal-500">
                    {current.role} • <span className="text-gold-600 font-medium">{current.project}</span> ({current.location})
                  </p>
                </div>
              </div>

              {/* Slider controls */}
              <div className="flex items-center space-x-3">
                <button
                  onClick={prevTestimonial}
                  className="p-3 border border-sand-300 hover:border-gold-400 hover:bg-gold-100 text-charcoal-700 transition-colors"
                  aria-label="Previous quote"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs text-charcoal-400 font-medium px-2">
                  {currentIndex + 1} / {TESTIMONIALS.length}
                </span>
                <button
                  onClick={nextTestimonial}
                  className="p-3 border border-sand-300 hover:border-gold-400 hover:bg-gold-100 text-charcoal-700 transition-colors"
                  aria-label="Next quote"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
