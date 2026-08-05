"use client";

import React, { useState } from 'react';
import { PROJECTS } from '../data/portfolioData';
import { Project, ProjectCategory } from '../types';
import { ArrowUpRight, Filter, Maximize2, MapPin, Layers } from 'lucide-react';

interface PortfolioProps {
  onSelectProject: (project: Project) => void;
}

export const Portfolio = ({ onSelectProject }: PortfolioProps) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const categories: ProjectCategory[] = [
    'All',
    'Homes',
    'Buildings',
    'Penthouses & Villas',
    'Commercial & Retail'
  ];

  const filteredProjects = PROJECTS.filter((project) => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Homes') return project.category === 'Homes';
    if (activeCategory === 'Buildings') return project.category === 'Buildings';
    if (activeCategory === 'Penthouses & Villas') return project.subcategory.includes('Villas') || project.subcategory.includes('Penthouses');
    if (activeCategory === 'Commercial & Retail') return project.subcategory.includes('Commercial') || project.subcategory.includes('Offices') || project.subcategory.includes('Hotels');
    return true;
  });

  return (
    <section id="portfolio" className="py-24 md:py-32 bg-alabaster-100 text-charcoal-800 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-ultra text-gold-500 font-semibold mb-3 block">
            Selected Portfolio & Case Studies
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-light text-charcoal-900 tracking-tight">
            Curated Spaces for Modern Living <br className="hidden sm:inline" />
            <span className="italic font-normal text-gold-600">& Global Architecture.</span>
          </h2>
          <p className="mt-4 text-sm text-charcoal-500 font-light leading-relaxed">
            Explore our collection of private residential sanctuaries and landmark commercial towers. Click any project for a complete architectural case study.
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap justify-center items-center gap-2 md:gap-4 mb-14 border-b border-sand-300 pb-6">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 text-xs uppercase tracking-widest transition-all duration-300 border ${
                activeCategory === category
                  ? 'bg-charcoal-800 text-white border-charcoal-800 shadow-md font-semibold'
                  : 'bg-white/60 text-charcoal-600 border-sand-300 hover:border-gold-400 hover:text-gold-600'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Portfolio Masonry / Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="group cursor-pointer bg-white border border-sand-300 shadow-sm hover:shadow-luxury transition-all duration-500 flex flex-col justify-between overflow-hidden animate-fade-in"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              {/* Image Container with Zoom & Hover Overlay */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand-200">
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 bg-charcoal-900/85 backdrop-blur-sm text-white text-[10px] uppercase tracking-wider font-medium">
                    {project.category} • {project.subcategory}
                  </span>
                </div>

                {/* Hover Dark Overlay with Quick Action Icon */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 via-charcoal-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-gold-400 text-charcoal-900 flex items-center justify-center transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-lg">
                    <Maximize2 className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Card Meta Content */}
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  <div className="flex items-center space-x-2 text-xs text-gold-600 mb-2">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{project.location}</span>
                    <span>•</span>
                    <span>{project.areaSqFt.toLocaleString('en-US')} sq.ft</span>
                  </div>

                  <h3 className="font-serif text-2xl font-normal text-charcoal-900 group-hover:text-gold-600 transition-colors mb-2">
                    {project.title}
                  </h3>

                  <p className="text-xs text-charcoal-500 font-light line-clamp-2 leading-relaxed mb-4">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-sand-200 flex items-center justify-between text-xs font-medium text-charcoal-800 group-hover:text-gold-600">
                  <span className="uppercase tracking-widest text-[10px]">Read Case Study</span>
                  <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state fallback */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-16 bg-white border border-sand-300">
            <p className="font-serif text-2xl text-charcoal-700 font-light">No projects found in this category.</p>
            <button
              onClick={() => setActiveCategory('All')}
              className="mt-4 px-6 py-2 bg-charcoal-800 text-white text-xs uppercase tracking-widest"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
