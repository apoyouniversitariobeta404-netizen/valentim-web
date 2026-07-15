# VALENTIM INMOBILIARIA - ARCHITECTURE & ORCHESTRATION RULES (For Claude)

## 1. Project Overview & Tech Stack
This project is a Premium Real Estate Landing Page / Web App ("Valentim Inmobiliaria").
You (Claude) are tasked with building the frontend components based on the following established architecture:
- **Framework:** Next.js 14+ (App Router)
- **Styling:** Tailwind CSS v4
- **Animations:** GSAP (ScrollTrigger) + Lenis (Smooth Scrolling)
- **Carousels:** Embla Carousel (React)
- **Maps:** Mapbox GL
- **Forms:** React Hook Form + Zod
- **Icons:** Lucide React

## 2. Design System & UX Rules (CRITICAL)
As the orchestrator (Antigravity), I strictly mandate the following design rules to achieve a "Premium Luxury UI":
1. **Glassmorphism & Elegance:** Use blur effects (`backdrop-blur-md`, `bg-white/10`), subtle borders (`border-white/20`), and generous padding (`p-8`, `py-24`).
2. **Typography:** Editorial, clean, and highly readable. Use deep contrast (e.g., very dark gray/black backgrounds with crisp white text for Dark Mode, or clean off-white for Light Mode).
3. **Animations (GSAP):** Do NOT use Framer Motion. All scroll-based animations, reveal effects, and parallax must be done using GSAP and `ScrollTrigger`. Keep animations buttery smooth and professional (no bouncy/cheap effects).
4. **Spacing:** "Breathe." Use massive section spacing (`gap-16`, `gap-32`, `mb-24`). Avoid cramped UIs.
5. **No Slop:** Do not output generic, templated components. Every card, hero section, and input must feel bespoke and expensive.

## 3. Integrations & Functional Requirements
When building components, ensure the following functionalities are seamlessly integrated:
1. **WhatsApp Business:** The site must include a persistent, elegantly designed WhatsApp Business connection (e.g., floating action button or embedded chat CTA) for direct sales inquiries.
2. **Blueprint / Diagnostics (Client Profiling):** The scheduling flow is NOT just a calendar. It must include a beautifully designed diagnostic form (using React Hook Form + Zod) aimed at **profiling the client** (knowing who they are, their investment goals, and how we will work with them) BEFORE they can book the consultation.
3. **Social Media Presence:** Integrate social media links strategically in the footer and contact sections, keeping the design minimalist.

## 4. Backend & Data Persistence (Vercel)
This is a full-stack Next.js app hosted on Vercel, which means we have a real backend. The Blueprint form MUST NOT be a fake frontend-only form.
1. Use **Next.js Server Actions** (`"use server"`) to handle the form submission securely on the server.
2. The Server Action must route the diagnostic data to a real destination. Prepare the action to either send an email (via **Resend**) or trigger a webhook (via **n8n / Zapier / CRM**). Never just `console.log` the data.

## 5. Directory Structure
- `src/app`: Pages, Layouts, SEO Metadata.
- `src/components/ui`: Reusable atomic components (Buttons, Inputs).
- `src/components/real-estate`: Domain-specific components (Property Cards, Grids, Map views).
- `src/lib`: Zod schemas, GSAP utility functions, API abstractions.

## 6. Official Context & Assets Repository (CRITICAL)
Before assuming or inventing any business logic, copy, properties, or images, you MUST check the official repository folder located at:
`../repositorio/` (Relative to this project root, or absolute path `F:/01_Trabajos universitarios/26_antigravity/antigravity_2.0/10_landig page inmobiliaria/repositorio`).
This folder contains the active projects information, commercial documents, and official high-quality photographs (e.g. inside "1. Inmobiliaria..." and "3. Alianza Beta-Valentim"). ALWAYS use this real data and these images instead of placeholders.

## 7. Copywriting & Marketing Angle
- **Core Proposition:** We are physically selling **LOTS (terrenos)**, BUT the marketing and copy must sell **the vision of the comfortable house** that will be built there. Do not focus purely on dirt and meters; focus on the lifestyle, the comfort, and the future home the client will experience. 
- Apply `marketing-psychology` skills to frame this vision aspirationaly.

## 8. Execution Instructions for Claude
When the user asks you to build a specific section (e.g., "Build the Hero", "Build the Property Grid"):
1. Read the provided content/assets from the user and from the `../repositorio/` folder.
2. Build the component as a React Server Component by default, unless hooks/GSAP/forms are needed (then use `"use client"`).
3. Ensure responsiveness (mobile-first approach).
4. Do NOT remove these rules. Abide by them for every file you generate.
