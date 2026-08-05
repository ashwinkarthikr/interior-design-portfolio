export type ProjectCategory = 'All' | 'Homes' | 'Buildings' | 'Penthouses & Villas' | 'Commercial & Retail';

export interface Project {
  id: string;
  title: string;
  category: 'Homes' | 'Buildings';
  subcategory: string;
  location: string;
  areaSqFt: number;
  year: string;
  clientType: 'Private Residential' | 'Corporate' | 'Commercial Retail' | 'Hospitality';
  coverImage: string;
  galleryImages: string[];
  shortDescription: string;
  fullDescription: string;
  scope: string[];
  materials: string[];
  featured?: boolean;
}

export interface Service {
  id: string;
  title: string;
  iconName: string;
  shortDesc: string;
  deliverables: string[];
  idealFor: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  project: string;
  location: string;
  avatar: string;
  rating: number;
}
