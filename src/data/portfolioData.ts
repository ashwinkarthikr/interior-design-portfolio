import { Project, Service, ProcessStep, Testimonial } from '../types';

export const HERO_SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=90",
    title: "Timeless Architecture & Refined Interior Spaces",
    subtitle: "Creating enduring residential sanctuaries and iconic commercial environments."
  },
  {
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2000&q=90",
    title: "Understated Luxury in Every Detail",
    subtitle: "Harmonizing raw natural stone, bespoke woodwork, and spatial clarity."
  },
  {
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2000&q=90",
    title: "Commercial Masterpieces Designed for Experience",
    subtitle: "Elevating brand identity through architectural precision and human-centric design."
  }
];

export const PROJECTS: Project[] = [
  {
    id: "pavilion-residence",
    title: "The Pavilion Residence",
    category: "Homes",
    subcategory: "Villas & Estates",
    location: "Aspen, Colorado",
    areaSqFt: 7800,
    year: "2024",
    clientType: "Private Residential",
    coverImage: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85",
    galleryImages: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=85"
    ],
    shortDescription: "A mountain modern sanctuary featuring floor-to-ceiling glass, board-formed concrete, and white oak paneling.",
    fullDescription: "Nestled in Aspen's alpine pine forest, The Pavilion Residence balances raw monolithic architecture with serene, warm residential comfort. Designed around an expansive central courtyard, every living space commands panoramic views of the snowfall while retaining intimate warmth inside.",
    scope: ["Full Interior Architecture", "Custom Millwork & Joinery", "Lighting & Spatial Layout", "Curated FF&E Procurement"],
    materials: ["Italian Travertine", "Smoked European Oak", "Custom Brushed Brass", "Raw Textured Linen", "Venetian Plaster"],
    featured: true
  },
  {
    id: "tribeca-modern-loft",
    title: "Tribeca Cast-Iron Loft",
    category: "Homes",
    subcategory: "Penthouses & Lofts",
    location: "New York City, NY",
    areaSqFt: 4200,
    year: "2023",
    clientType: "Private Residential",
    coverImage: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85",
    galleryImages: [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1600&q=85"
    ],
    shortDescription: "A historic cast-iron building converted into a quiet minimalist haven with vaulted ceilings and sculpted marble.",
    fullDescription: "Sensitively restoring original 19th-century structural columns while injecting high-precision contemporary Italian minimalist furniture. The open-plan layout creates effortless fluid transitions between chef's kitchen, dining salon, and private gallery rooms.",
    scope: ["Adaptive Reuse Architecture", "Interior Architecture", "Bespoke Lighting Design", "Art Curation"],
    materials: ["Calacatta Viola Marble", "Reclaimed Heart Pine", "Blackened Steel", "Bouclé Textiles"],
    featured: true
  },
  {
    id: "aura-corporate-hq",
    title: "Aura Investment Global HQ",
    category: "Buildings",
    subcategory: "Corporate Offices",
    location: "Zurich, Switzerland",
    areaSqFt: 18500,
    year: "2024",
    clientType: "Corporate",
    coverImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=85",
    galleryImages: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1600&q=85"
    ],
    shortDescription: "A state-of-the-art global financial headquarters designed for quiet focus, executive privacy, and organic hospitality.",
    fullDescription: "Rethinking corporate workplace dynamics. We replaced traditional office grid corridors with sculpted curved timber walls, acoustic wool acoustic screens, and panoramic glass boardrooms that flood the floorplate with soft natural daylight.",
    scope: ["Space Planning & Interior Architecture", "Custom Workstation Systems", "Executive Boardroom Tech Integration", "Acoustic Engineering"],
    materials: ["Swiss Walnut", "Acoustic Felt & Wool", "Matte Anodized Aluminum", "Terrazzo Flooring"],
    featured: true
  },
  {
    id: "kyoto-zen-villa",
    title: "Higashiyama Zen Residence",
    category: "Homes",
    subcategory: "Villas & Estates",
    location: "Kyoto, Japan",
    areaSqFt: 5400,
    year: "2023",
    clientType: "Private Residential",
    coverImage: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1400&q=85",
    galleryImages: [
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85"
    ],
    shortDescription: "Harmonizing Japanese spatial traditionalism (Wabi-Sabi) with refined contemporary European interior detailing.",
    fullDescription: "Designed alongside master Kyoto craftsmen, this residence incorporates traditional Shoji screen motifs reinterpretations, Shou Sugi Ban charred wood exteriors, and seamless indoor-outdoor moss garden courtyards.",
    scope: ["Masterplan & Architectural Interiors", "Landscape Integration", "Custom Furnishings", "Tea Room Craftsmanship"],
    materials: ["Hinoki Wood", "Shou Sugi Ban Cedar", "Washi Paper Panels", "River Stone Pebble Basins"],
    featured: false
  },
  {
    id: "verve-boutique-hotel",
    title: "Verve Grand Boutique Hotel",
    category: "Buildings",
    subcategory: "Hotels & Hospitality",
    location: "Milan, Italy",
    areaSqFt: 32000,
    year: "2024",
    clientType: "Hospitality",
    coverImage: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=85",
    galleryImages: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1600&q=85"
    ],
    shortDescription: "A 45-suite luxury boutique hotel combining Milanese mid-century heritage with opulent modern textures.",
    fullDescription: "From the dramatic double-height reception lounge to the intimate subterranean cocktail bar, Verve Hotel crafts an unforgettable sensory journey for global travelers seeking refined warmth and design distinction.",
    scope: ["Full Interior Concept & Execution", "Suite Layout & FF&E", "Lounge & Restaurant Architecture", "Lighting Masterplan"],
    materials: ["Breccia Medicea Marble", "Polished Walnut", "Deep Green Velvet", "Hand-blown Murano Glass"],
    featured: true
  },
  {
    id: "noho-flagship-retail",
    title: "Atelier Maison Flagship",
    category: "Buildings",
    subcategory: "Commercial & Retail",
    location: "SoHo, New York",
    areaSqFt: 6100,
    year: "2023",
    clientType: "Commercial Retail",
    coverImage: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1400&q=85",
    galleryImages: [
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1600&q=85"
    ],
    shortDescription: "A gallery-inspired luxury fashion retail space designed around monolithic pedestal sculptures and soft ambient light.",
    fullDescription: "Stripping back retail chaos to create a serene museum-like atmosphere where couture garments take center stage. Plaster niches, concealed cove lighting, and seamless micro-cement flooring elevate the client journey.",
    scope: ["Retail Storefront Architecture", "Custom Display Pedestals", "Illumination Design", "VIP Fitting Salon Layout"],
    materials: ["Seamless Beige Micro-cement", "Raw Sandstone", "Warm Brushed Gold Hardware"],
    featured: false
  },
  {
    id: "bel-air-minimalist-estate",
    title: "The Bel-Air Ridge Estate",
    category: "Homes",
    subcategory: "Villas & Estates",
    location: "Los Angeles, CA",
    areaSqFt: 11200,
    year: "2024",
    clientType: "Private Residential",
    coverImage: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=85",
    galleryImages: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85"
    ],
    shortDescription: "Extensive hillside residential compound featuring infinity pool reflection decks and seamless spatial flow.",
    fullDescription: "Perched above the Bel-Air canyons, this estate utilizes sweeping cantilevers, automated glass pocket doors, and limestone flooring that extends out to outdoor fire lounges.",
    scope: ["Full Villa Architecture", "Custom Wine Cellar & Wellness Spa", "Interior Furnishing", "Turnkey Procurement"],
    materials: ["Portuguese Limestone", "Teak Exterior Wood", "Bronze Trim", "Custom Wool Carpets"],
    featured: true
  },
  {
    id: "skyline-glass-tower-lobby",
    title: "One Park Avenue Lobby & Amenities",
    category: "Buildings",
    subcategory: "Multi-Family & Lobbies",
    location: "London, UK",
    areaSqFt: 14500,
    year: "2024",
    clientType: "Corporate",
    coverImage: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1400&q=85",
    galleryImages: [
      "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1600&q=85",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85"
    ],
    shortDescription: "Grand entrance foyer, concierge desk, resident lounge, and sky club for a 52-story residential luxury tower.",
    fullDescription: "Transforming high-rise communal areas into bespoke, warm luxury spaces. Featuring a 24-foot feature waterfall wall in honed travertine and custom hand-knotted silk rugs.",
    scope: ["Lobby & Common Area Design", "Executive Resident Lounge", "Concierge Desk Engineering", "Lighting Master Plan"],
    materials: ["Honed Silver Travertine", "Smoked Glass", "Brushed Champagne Brass", "Custom Italian Leather"],
    featured: false
  }
];

export const SERVICES: Service[] = [
  {
    id: "residential-interiors",
    title: "Residential Interiors & Estates",
    iconName: "Home",
    shortDesc: "End-to-end bespoke interior architecture for private residences, luxury penthouses, coastal villas, and country estates.",
    deliverables: [
      "Architectural Spatial Reconfiguration",
      "Bespoke Kitchen & Bath Architecture",
      "Custom Furniture & Millwork Drawings",
      "Full Material Palette & Textile Curation"
    ],
    idealFor: "Homeowners seeking custom, high-end living spaces built around their daily rituals and aesthetic preferences."
  },
  {
    id: "commercial-buildings",
    title: "Commercial & Building Interiors",
    iconName: "Building2",
    shortDesc: "Human-centric, brand-defining interior architecture for corporate headquarters, luxury hotels, lobbies, and retail flagships.",
    deliverables: [
      "Brand-Aligned Interior Concept",
      "Executive Boardrooms & Workspace Design",
      "High-Traffic Durability Specifications",
      "Building Code & Accessibility Compliance"
    ],
    idealFor: "Developers, corporate executives, and hospitality brands seeking architectural distinction."
  },
  {
    id: "space-planning",
    title: "Architectural Space Planning",
    iconName: "Layout",
    shortDesc: "Rigorous spatial optimization to maximize natural illumination, circulation flow, and ergonomic comfort.",
    deliverables: [
      "Comprehensive Floor Plan Analysis",
      "Acoustic & Sightline Optimization",
      "3D Spatial Volumetric Diagrams",
      "Structural Feasibility Reviews"
    ],
    idealFor: "Complex spatial challenges requiring structural clarity and seamless room transitions."
  },
  {
    id: "3d-visualization",
    title: "3D Photorealistic Visualization",
    iconName: "Eye",
    shortDesc: "Hyper-realistic 3D visual renderings and virtual walkthroughs allowing clients to experience spaces prior to construction.",
    deliverables: [
      "4K Photorealistic Interior Renderings",
      "Material Lighting Simulation",
      "360-Degree VR Interactive Tours",
      "Architectural Fly-Through Videos"
    ],
    idealFor: "Visualizing finishes, lighting moods, and spatial volumes with complete clarity."
  },
  {
    id: "turnkey-execution",
    title: "Turnkey Project Execution",
    iconName: "CheckCircle2",
    shortDesc: "Complete end-to-end management from contractor coordination and material procurement to white-glove installation.",
    deliverables: [
      "On-Site Architectural Supervision",
      "Global Material & FF&E Procurement",
      "Budget & Construction Schedule Tracking",
      "White-Glove Styling & Handover"
    ],
    idealFor: "Busy clients who want seamless execution with guaranteed quality standards."
  },
  {
    id: "furniture-curation",
    title: "Bespoke FF&E & Art Curation",
    iconName: "Armchair",
    shortDesc: "Sourcing rare vintage pieces, commissioning custom artisan furniture, and curating fine art collections for interiors.",
    deliverables: [
      "Global Artisan & Antiques Sourcing",
      "Custom Furniture Fabrication",
      "Lighting & Acoustic Textile Selection",
      "Art Gallery & Sculptural Curation"
    ],
    idealFor: "Interiors that demand one-of-a-kind art pieces and tailored furniture design."
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery & Spatial Audit",
    subtitle: "Understanding your vision, lifestyle, and spatial parameters.",
    description: "We initiate every project with in-depth consultations, site measurements, functional requirements analysis, and budget alignment. We explore your lifestyle, aesthetic aspirations, and spatial possibilities.",
    deliverables: [
      "Initial Design Brief & Concept Direction",
      "Site Architectural Assessment",
      "Spatial Feasibility Study & Budget Allocation"
    ]
  },
  {
    number: "02",
    title: "Concept & 3D Visualization",
    subtitle: "Transforming ideas into tangible 3D renders and material boards.",
    description: "We craft moodboards, spatial layouts, and hyper-realistic 3D renders. You will touch physical samples of marble, timber, fabrics, and metals while seeing exactly how your finished space will look.",
    deliverables: [
      "Detailed 2D CAD Floor Plans & Elevations",
      "High-Resolution 3D Renderings",
      "Physical Material & Finishes Palette Board"
    ]
  },
  {
    number: "03",
    title: "Engineering & Procurement",
    subtitle: "Precision technical blueprints and global material sourcing.",
    description: "Our studio generates full construction documentation, millwork shop drawings, lighting layouts, and handles direct ordering from European stone quarries, artisan joiners, and furniture makers.",
    deliverables: [
      "Complete Construction Blueprint Package",
      "Custom Millwork & Electrical Drawings",
      "FF&E Procurement Schedules & Logistics Tracking"
    ]
  },
  {
    number: "04",
    title: "Turnkey Execution & Handover",
    subtitle: "On-site precision management leading to the final reveal.",
    description: "We manage every contractor detail on-site to ensure uncompromising quality. Once construction finishes, our team styles every room down to the last art accent before presenting you your key.",
    deliverables: [
      "Daily/Weekly Construction Supervision",
      "White-Glove Installation & Art Placement",
      "Final Quality Audit & Key Handover"
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    quote: "Atelier Vallon transformed our Aspen residence into a serene masterpiece. Their eye for subtle texture, raw stone harmony, and lighting is unmatched anywhere in the world.",
    author: "Harrison & Evelyn Vance",
    role: "Private Homeowners",
    project: "The Pavilion Residence",
    location: "Aspen, Colorado",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
    rating: 5
  },
  {
    id: "2",
    quote: "For our Zurich headquarters, we needed a space that inspired confidence in global investors while feeling warm and human. The result exceeded every expectation.",
    author: "Marcella Thorne",
    role: "Managing Director, Aura Capital",
    project: "Aura Global HQ",
    location: "Zurich, Switzerland",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80",
    rating: 5
  },
  {
    id: "3",
    quote: "Working with the Vallon team on our Tribeca loft was the smoothest architectural experience of my life. Their attention to detail in joinery and marble cuts is remarkable.",
    author: "Julian Sterling",
    role: "Art Collector & Tech Founder",
    project: "Tribeca Cast-Iron Loft",
    location: "New York City",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    rating: 5
  }
];

export const PRESS_ITEMS = [
  { title: "Architectural Digest", detail: "Top 100 Global Interior Design Studios 2024" },
  { title: "Elle Decor", detail: "Residential Masterpiece of the Year Award" },
  { title: "Wallpaper* Magazine", detail: "Best Commercial Office Architecture Design" },
  { title: "Vogue Living", detail: "The New Wave of Understated Luxury Interiors" }
];
