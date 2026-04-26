# MannIT Innovations — Single-Page Marketing Site

## Original Problem Statement
Modern, responsive single-page React website for MannIT Innovations Private Limited (tagline: "One stop IT Shop"). IT/AI services company offering AI Consulting, AI Training, AI Services & Support, AI Boxes, High-end Servers, Desktops & Laptops, Computer Accessories, Printers, CCTV & Biometric Devices. Tailwind CSS only (no shadcn). Lucide-react icons + framer-motion animations. White & green theme (user override of original blue/purple). Frontend-only contact form with success toast (no backend storage).

## Architecture
- React 19 functional components + hooks
- Tailwind CSS exclusively (no external UI libs)
- framer-motion for entrance & micro-animations
- lucide-react for iconography
- Custom Toast context (no sonner)
- Single page; section IDs drive smooth scroll (about, services, products, why-us, testimonials, contact)

## User Personas
- IT decision-makers in Indian SMBs/enterprises evaluating AI consulting + hardware partners
- Procurement managers sourcing servers, laptops, CCTV
- Technical leads researching AI deployment vendors

## Core Requirements (Static)
- Sticky glassmorphism navbar with smooth scroll
- 9-service grid with icons
- 3 product cards with Unsplash imagery
- 6 differentiators + 4 stat counters
- 3 dummy testimonials
- Contact form with frontend validation + toast feedback
- Footer with company address (Plot 6 Medavakkam main road Madipakkam Chennai – 600091)
- Fully responsive (mobile menu)

## Implemented (2025-12)
- All 8 sections built and styled per design guidelines (white/green Swiss aesthetic, Outfit + DM Sans fonts)
- Reusable ServiceCard and ProductCard components
- Custom ToastProvider + Toast component (success & error variants)
- Mobile hamburger menu with AnimatePresence + delayed-scroll fix
- Form validation: name (≥2 chars), email regex, message (≥10 chars), error toast on invalid submit, success toast on valid submit
- Data-testid coverage on all interactive elements
- Smooth scrolling with 72px offset for sticky navbar
- Animated stats, hover-lift cards, animated underline on hero

## Backlog
### P1
- Replace placeholder phone/email with real contact info once provided
- Real Google Maps embed for office address
- Customer logo strip / clientele bar
### P2
- Backend lead-capture endpoint (currently frontend-only by user choice)
- Blog/case-studies section
- Multi-language (Tamil) toggle
- Dark theme variant
- Analytics dashboard for form submissions

## Tech Decisions
- No backend integration — user explicitly chose frontend-only with toast
- No shadcn — problem statement mandated Tailwind only
- Theme override: white/green per user (vs. problem statement's blue/purple)
