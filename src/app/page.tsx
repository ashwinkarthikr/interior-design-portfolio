"use client";

import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Portfolio } from '../components/Portfolio';
import { ProjectModal } from '../components/ProjectModal';
import { Services } from '../components/Services';
import { Process } from '../components/Process';
import { Estimator } from '../components/Estimator';
import { Testimonials } from '../components/Testimonials';
import { PressAwards } from '../components/PressAwards';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';
import { Project } from '../types';

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <main className="min-h-screen relative bg-alabaster-200">
      {/* Sticky Minimal Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <About />

      {/* Portfolio Section */}
      <Portfolio onSelectProject={(project) => setSelectedProject(project)} />

      {/* Case Study Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      {/* Services Section */}
      <Services />

      {/* Process 4-Step Flow */}
      <Process />

      {/* Interactive Project Estimator Tool */}
      <Estimator />

      {/* Client Testimonials */}
      <Testimonials />

      {/* Featured Press & Awards */}
      <PressAwards />

      {/* Contact Section */}
      <Contact />

      {/* Footer */}
      <Footer />
    </main>
  );
}
