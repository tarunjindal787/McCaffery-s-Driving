# McCaffery's Driving School

Premium multi-page marketing + booking website for McCaffery's Driving
School (Emu Plains, Penrith & Lower Mountains, NSW). Next.js 16 (App
Router), TypeScript, Tailwind CSS 4, `motion` for scroll animation, and
React Three Fiber for the "Drive Ready" 3D scenario experience.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Environment variables

The booking and contact forms (`src/lib/enquiries.ts`) send email via
[Resend](https://resend.com). Without these set, both forms still work but
show an honest "please call us" fallback instead of claiming a submission
succeeded:

```bash
RESEND_API_KEY=...
ENQUIRY_TO_EMAIL=you@yourdomain.com
```

## Before launch

See `OWNER-REVIEW.md` for every placeholder (pricing, testimonials,
photography, the owner's own story) that needs real content before this
goes live, and `DESIGN.md` for the design system this was built against.

## Project structure

- `src/app/*/page.tsx` — one file per route (8 pages total)
- `src/components/` — shared UI (`Button`, `Container`, `Reveal`, …), plus
  `home/`, `drive-ready/`, and `three/` subfolders for page-specific and 3D
  components
- `src/lib/business.ts` — single source of truth for business facts, nav,
  lesson services, FAQs, and testimonials
- `src/lib/enquiries.ts` — the booking/contact form server action
- `research/competitor-analysis.md` — internal competitor research that
  informed the site's differentiation (not shown to visitors)
