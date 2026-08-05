"use client";

import React, { useState, useEffect } from 'react';
import { HERO_SLIDES } from '../data/portfolioData';
import { ArrowRight, ChevronLeft, ChevronRight, Compass } from 'lucide-react';

export const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <section id="hero" className="relative h-screen min-h-[650px] w-full flex items-center justify-center overflow-hidden bg-charcoal-900">
      {/* Background Image Slideshow with Overlay */}
      {HERO_SLIDES.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center scale-105 transition-transform duration-[8000ms] ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal-900/80 via-charcoal-900/50 to-transparent" />
          <div className="absolute inset-0 bg-black/20" />
        </div>
      ))}

      {/* Hero Content Overlay */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-12 w-full text-white pt-24 pb-16 flex flex-col justify-between h-full">
        <div className="my-auto max-w-3xl">
          <div className="inline-flex items-center space-x-3 mb-6 px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 text-xs uppercase tracking-ultra text-gold-300">
            <Compass className="w-3.5 h-3.5" />
            <span>Residential Homes & Commercial Architecture</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light leading-[1.1] tracking-tight mb-6 text-alabaster-50">
            Transforming spaces into <br className="hidden sm:inline" />
            <span className="italic font-normal text-gold-300">timeless architectural</span> narratives.
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-alabaster-300/90 font-light max-w-2xl mb-10 leading-relaxed">
            {HERO_SLIDES[currentSlide].subtitle} Bespoke interior architecture tailored for high-end residential estates and iconic commercial towers worldwide.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <a
              href="#portfolio"
              className="inline-flex justify-center items-center space-x-3 text-xs uppercase tracking-ultra px-8 py-4 bg-gold-400 text-charcoal-900 hover:bg-gold-300 font-semibold transition-all shadow-lg hover:shadow-gold-400/20"
            >
              <span>View Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href="#about"
              className="inline-flex justify-center items-center space-x-3 text-xs uppercase tracking-ultra px-8 py-4 bg-transparent border border-white/40 text-white hover:border-white hover:bg-white/10 transition-all backdrop-blur-sm"
            >
              <span>Our Philosophy</span>
            </a>
          </div>
        </div>

        {/* Bottom Metrics Bar & Controls */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-8 border-t border-white/15 items-center">
          <div className="hidden md:flex items-center space-x-4 text-xs text-white/80">
            <span className="font-serif text-2xl text-gold-300 font-light">15+</span>
            <span className="uppercase tracking-wider text-[10px] leading-tight">Years of International Distinction</span>
          </div>

          <div className="hidden md:flex items-center space-x-4 text-xs text-white/80">
            <span className="font-serif text-2xl text-gold-300 font-light">140+</span>
            <span className="uppercase tracking-wider text-[10px] leading-tight">Estates & Commercial Towers</span>
          </div>

          <div className="hidden md:flex items-center space-x-4 text-xs text-white/80">
            <span className="font-serif text-2xl text-gold-300 font-light">28</span>
            <span className="uppercase tracking-wider text-[10px] leading-tight">Global Architecture Awards</span>
          </div>

          {/* Slider Controls */}
          <div className="flex items-center justify-between md:justify-end space-x-4 w-full">
            <div className="flex space-x-2">
              {HERO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-1 transition-all duration-500 ${
                    idx === currentSlide ? 'w-8 bg-gold-400' : 'w-3 bg-white/40 hover:bg-white'
                  }`}
                  aria-label={`Slide ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex space-x-2">
              <button
                onClick={prevSlide}
                className="p-2.5 border border-white/20 hover:border-white text-white/80 hover:text-white transition-colors backdrop-blur-sm"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={nextSlide}
                className="p-2.5 border border-white/20 hover:border-white text-white/80 hover:text-white transition-colors backdrop-blur-sm"
                aria-label="Next slide"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
