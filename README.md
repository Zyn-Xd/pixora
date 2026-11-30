# Pixora — design-subscription landing page

Next.js 16 (App Router) · React 19 · Tailwind CSS v4 · Framer Motion · lucide-react

## Run it
```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Rebrand it
All copy (name, price, FAQs, services, testimonials, clients, time slots) lives in `lib/content.js`.
Colours, fonts and gradients live in `app/globals.css` (`@theme` block + `grad-*` utilities).

## Structure
- `app/page.jsx` – section order
- `components/ui.jsx` – Smiley, Sticker, Logo, Reveal, SplitHeading, Magnetic, StartPill
- `components/*` – Navbar, Hero, HowItWorks, LogoMarquee, Benefits (+About), Testimonial, WorkServices, Pricing, FAQ, Footer
- `preview/main.jsx` – optional entry for a single-file preview build (esbuild)

## Interactions
Scroll progress bar · hide-on-scroll nav · word-by-word headline reveals · 3D tilt + glare hero card ·
blinking/floating smileys · fanning work cards · draggable service pills & footer smileys ·
benefits carousel with arrows · auto-rotating testimonials · recent-work modal · monthly/quarterly
pricing toggle with animated price · FAQ accordion · copy-email button · working booking calendar
(month nav, weekday slots, confirmation).
# pixora
