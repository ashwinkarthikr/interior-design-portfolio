# Atelier Vallon — Interior Design Studio Portfolio

A high-end portfolio website for a luxury architecture and interior design studio. Built with Next.js, it showcases residential and commercial projects across global locations, a service offering, an interactive project estimator, client testimonials, and a contact section.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Utilities:** clsx, tailwind-merge

## Project Structure

```
src/
├── app/
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Main page — composes all sections
├── components/
│   ├── Navbar.tsx        # Sticky minimal navigation
│   ├── Hero.tsx          # Full-screen slideshow hero
│   ├── About.tsx         # Studio philosophy & identity
│   ├── Portfolio.tsx     # Filterable project grid
│   ├── ProjectModal.tsx  # Case study detail modal
│   ├── Services.tsx      # Service offering cards
│   ├── Process.tsx       # 4-step project process
│   ├── Estimator.tsx     # Interactive project cost estimator
│   ├── Testimonials.tsx  # Client testimonial carousel
│   ├── PressAwards.tsx   # Press features & awards
│   ├── Contact.tsx       # Contact form & studio info
│   └── Footer.tsx        # Site footer
├── data/
│   └── portfolioData.ts  # All content — projects, services, testimonials
└── types/
    └── index.ts          # Shared TypeScript types
```

## Sections

- **Hero** — Full-screen rotating slideshow with cinematic architecture photography
- **About** — Studio story and design philosophy
- **Portfolio** — 8 featured projects filterable by category (Homes / Buildings), with a modal case study view including gallery, scope, and materials
- **Services** — 6 service offerings from residential interiors to bespoke FF&E curation
- **Process** — 4-step project workflow from discovery to key handover
- **Estimator** — Interactive tool for clients to get a rough project scope estimate
- **Testimonials** — Client quotes from projects in Aspen, Zurich, and New York
- **Press & Awards** — Features from Architectural Digest, Elle Decor, Wallpaper*, and Vogue Living
- **Contact** — Inquiry form and studio contact details

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Deployment

This project is hosted on **Netlify**. To deploy:

1. Connect the GitHub repo (`polonium84r-ui/design`) to Netlify
2. Set the build command to `npm run build`
3. Set the publish directory to `.next`
4. Netlify auto-detects Next.js and applies the Next.js Runtime

To build locally:

```bash
npm run build
npm run start
```
