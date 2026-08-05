"use client";

import React, { useState, useEffect } from 'react';
import { Project } from '../types';
import { X, MapPin, Maximize2, Layers, Calendar, User, ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal = ({ project, onClose }: ProjectModalProps) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const nextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % project.galleryImages.length);
  };

  const prevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + project.galleryImages.length) % project.galleryImages.length);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-charcoal-900/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 md:p-10 animate-fade-in">
      <div className="bg-alabaster-200 border border-sand-300 w-full max-w-6xl max-h-[92vh] overflow-y-auto shadow-modal relative flex flex-col my-auto">
        {/* Sticky Header inside Modal */}
        <div className="sticky top-0 z-30 bg-alabaster-200/95 backdrop-blur-md border-b border-sand-300 px-6 sm:px-8 py-5 flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-ultra text-gold-600 font-semibold block">
              Case Study • {project.category} ({project.subcategory})
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl text-charcoal-900 font-light">
              {project.title}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 bg-white border border-sand-300 text-charcoal-700 hover:bg-charcoal-900 hover:text-white transition-colors rounded-none"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Gallery Viewer */}
        <div className="p-6 sm:p-8 space-y-8">
          <div className="relative aspect-[16/9] w-full bg-charcoal-900 overflow-hidden group shadow-md">
            <img
              src={project.galleryImages[activeImageIndex]}
              alt={`${project.title} gallery view ${activeImageIndex + 1}`}
              className="w-full h-full object-cover object-center transition-all duration-500"
            />

            {/* Slider Navigation Buttons */}
            {project.galleryImages.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-charcoal-900/80 hover:bg-gold-400 hover:text-charcoal-900 text-white transition-colors border border-white/20"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-charcoal-900/80 hover:bg-gold-400 hover:text-charcoal-900 text-white transition-colors border border-white/20"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                <div className="absolute bottom-4 right-4 px-3 py-1 bg-charcoal-900/80 backdrop-blur-sm text-white text-xs tracking-wider">
                  {activeImageIndex + 1} / {project.galleryImages.length}
                </div>
              </>
            )}
          </div>

          {/* Gallery Thumbnails */}
          {project.galleryImages.length > 1 && (
            <div className="flex space-x-3 overflow-x-auto pb-2">
              {project.galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-24 aspect-[4/3] flex-shrink-0 overflow-hidden border-2 transition-all ${
                    idx === activeImageIndex ? 'border-gold-500 scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Project Details Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
            {/* Left Specs Summary Box */}
            <div className="lg:col-span-4 bg-white p-6 border border-sand-300 space-y-6 h-fit">
              <h3 className="font-serif text-xl font-normal text-charcoal-900 pb-3 border-b border-sand-200">
                Architectural Specifications
              </h3>

              <div className="space-y-4 text-xs">
                <div className="flex items-center justify-between py-2 border-b border-sand-100">
                  <span className="text-charcoal-500 flex items-center"><MapPin className="w-3.5 h-3.5 mr-2 text-gold-500" /> Location</span>
                  <span className="font-semibold text-charcoal-900">{project.location}</span>
                </div>

                <div className="flex items-center justify-between py-2 border-b border-sand-100">
                  <span className="text-charcoal-500 flex items-center"><Layers className="w-3.5 h-3.5 mr-2 text-gold-500" /> Total Area</span>
                  <span className="font-semibold text-charcoal-900">{project.areaSqFt.toLocaleString('en-US')} sq.ft</span>
                </div>

                <div className="flex items-center justify-between py-2 border-b border-sand-100">
                  <span className="text-charcoal-500 flex items-center"><Calendar className="w-3.5 h-3.5 mr-2 text-gold-500" /> Year Completed</span>
                  <span className="font-semibold text-charcoal-900">{project.year}</span>
                </div>

                <div className="flex items-center justify-between py-2 border-b border-sand-100">
                  <span className="text-charcoal-500 flex items-center"><User className="w-3.5 h-3.5 mr-2 text-gold-500" /> Client Category</span>
                  <span className="font-semibold text-charcoal-900">{project.clientType}</span>
                </div>
              </div>

              {/* Material Palette */}
              <div>
                <h4 className="text-xs uppercase tracking-widest text-gold-600 font-semibold mb-3">
                  Material & Texture Palette
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.materials.map((mat, i) => (
                    <span key={i} className="px-2.5 py-1 bg-sand-100 border border-sand-200 text-[11px] text-charcoal-800">
                      {mat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Consultation Callout */}
              <div className="pt-4 border-t border-sand-200">
                <a
                  href="#contact"
                  onClick={onClose}
                  className="w-full inline-flex justify-center items-center space-x-2 text-xs uppercase tracking-widest px-4 py-3 bg-charcoal-800 text-white hover:bg-gold-500 transition-colors font-semibold"
                >
                  <span>Inquire About Similar Project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right Narrative & Scope */}
            <div className="lg:col-span-8 space-y-6">
              <div>
                <h3 className="font-serif text-2xl text-charcoal-900 font-light mb-3">
                  Design Narrative & Vision
                </h3>
                <p className="text-sm md:text-base text-charcoal-600 leading-relaxed font-light mb-4">
                  {project.fullDescription}
                </p>
              </div>

              {/* Scope Breakdown */}
              <div className="bg-white/80 p-6 border border-sand-300">
                <h4 className="font-serif text-xl font-normal text-charcoal-900 mb-4">
                  Scope of Services Provided
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {project.scope.map((item, index) => (
                    <div key={index} className="flex items-center space-x-3 text-xs text-charcoal-800">
                      <CheckCircle2 className="w-4 h-4 text-gold-500 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Aesthetic Statement */}
              <div className="p-6 bg-gold-100/50 border-l-2 border-gold-500">
                <p className="font-serif text-lg italic text-charcoal-800">
                  "Every millimeter of joinery and stone detailing was engineered to reflect quiet, enduring elegance."
                </p>
                <span className="text-xs uppercase tracking-wider text-gold-600 font-semibold mt-2 block">
                  — Atelier Vallon Architectural Team
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
