---
name: McCaffery's Driving School
description: A boutique automotive marque's site grafted onto a local driving school — midnight navy, electric lime, and asymmetrical editorial type.
colors:
  midnight-navy: "#0b1220"
  navy-deep: "#070b14"
  navy-raised: "#111a2d"
  graphite: "#15171c"
  paper: "#fafaf8"
  paper-dim: "#e7e6e1"
  lime: "#c6ff3d"
  lime-deep: "#9fd822"
  metal: "#8a8f98"
  metal-dim: "#4d525c"
  line-on-dark: "rgba(250, 250, 248, 0.12)"
  line-on-light: "rgba(11, 18, 32, 0.12)"
typography:
  display:
    fontFamily: "Unbounded, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 6vw, 5rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Unbounded, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 4vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Unbounded, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.1
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Unbounded, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    letterSpacing: "0.02em"
rounded:
  pill: "9999px"
  xl: "12px"
  "3xl": "24px"
spacing:
  section-y: "6rem"
  section-y-compact: "3.5rem"
  container-px: "1.5rem"
  container-px-md: "2.5rem"
  container-max: "1400px"
components:
  button-primary:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.navy-deep}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
  button-primary-hover:
    backgroundColor: "{colors.lime-deep}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
  button-ghost-dark:
    backgroundColor: "transparent"
    textColor: "{colors.midnight-navy}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
  button-ghost-light:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
  button-solid-dark:
    backgroundColor: "{colors.navy-deep}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "14px 28px"
---

# Design System: McCaffery's Driving School

## Overview

**Creative North Star: "The Boutique Marque"**

McCaffery's reads like a premium automotive brand's site that happens to teach people to drive, not a driving-school template that happens to use dark mode. The system is dark-grounded, oversized, and asymmetrical: midnight navy and graphite fields carry a single saturated lime accent used sparingly and deliberately — on CTAs, active states, and the 3D scene's glow — never scattered across a page as decoration. Section rhythm alternates dark navy/graphite grounds with light paper grounds, giving the scroll a cinematic beat instead of a uniform page.

Composition is editorial, not componentized: content is built from oversized headline blocks, offset grids (`1.05fr/0.95fr`, `0.9fr/1.1fr` — never even halves), and hairline-divider lists where a generic template would reach for a rounded card grid. This was a deliberate, confirmed correction — an early pass shipped kickers/eyebrows and uniform card grids and both were removed in favor of the asymmetrical, kicker-free, divider-list language documented below. No unicode or icon-font glyphs appear anywhere; every icon in the shipped build is a hand-authored inline SVG.

**Key Characteristics:**
- Dark navy/graphite grounds alternating with light paper grounds, section by section.
- One saturated accent (lime) used only on calls to action, active/open states, and the 3D scene's emissive glow.
- Oversized Unbounded display type at extreme weights (700–900), set tight (`leading-[0.98]` to `leading-[1.02]`).
- Asymmetrical, unequal-fraction grids; no centered hero, no uniform card grid.
- Hairline `border-t`/`divide-y` lists replace cards wherever content repeats.
- A signature WebGL 3D car-and-road scene in the hero, with a hand-drawn SVG fallback carrying the same material language.

## Colors

The palette is two dark grounds, one light ground, one accent, and a narrow metal/line neutral set — no secondary or tertiary hue; lime is the system's only saturated color.

### Primary
- **Electric Lime** (`#c6ff3d`): the system's one saturated accent. Primary button fills, active/open accordion state, in-copy emphasis spans (`<span className="text-lime">`), the 3D scene's emissive stripes/road-dashes/pointlight, and ::selection background. Used at low surface coverage by design — it marks the single thing to do or notice on a screen, not a decorative color.
- **Lime Deep** (`#9fd822`): the hover/pressed state of lime fills, and the scrollbar thumb color. Never used as a standalone surface color.

### Neutral
- **Midnight Navy** (`#0b1220`): the default dark section ground (`body` background, most sections' `bg-navy`).
- **Navy Deep** (`#070b14`): the darkest ground — hero, navbar, footer, mobile CTA bar, and the "deep" half of every dark/light pairing (e.g. `FinalCta`'s solid-dark button).
- **Navy Raised** (`#111a2d`): a one-step-lighter surface for content that sits "on top of" navy, e.g. the enquiry form's success-state panel.
- **Graphite** (`#15171c`): the alternate dark section ground used for sections that need to read as a distinct beat from navy (Drive Ready teaser, Service Area teaser) without switching to the light ground.
- **Paper** (`#fafaf8`): light section ground and all text-on-dark color.
- **Paper Dim** (`#e7e6e1`): reserved secondary light-ground tone (declared as a token; not yet reused across shipped sections — treat as provisional until a second light surface needs it).
- **Metal** (`#8a8f98`): muted label/caption color on dark grounds (section eyebrow-style labels in the footer, muted body copy at ~55-65% opacity is layered on top of `paper`/`navy` instead, see below).
- **Metal Dim** (`#4d525c`): the dimmest neutral, used for copyright/legal line text.
- **Line on Dark** (`rgba(250,250,248,0.12)`) / **Line on Light** (`rgba(11,18,32,0.12)`): the only border/divider color family. Every hairline — section dividers, accordion rules, divider-lists, card borders — pulls from one of these two tokens depending on ground.

Most body-copy muting is done with opacity modifiers on `paper`/`navy` (`text-paper/60`, `text-paper/45`, `text-navy/60`) rather than a separate gray scale — treat `metal`/`metal-dim` as the two fixed neutral tokens and opacity-modified `paper`/`navy` as the flexible muting mechanism.

### Named Rules
**The One Accent Rule.** Lime is the only saturated color in the system. It appears on primary CTAs, one active/open state per interactive group, and the 3D scene's glow elements — never as a section background by itself except the single inverted `FinalCta` section, and never doubled up with a second saturated hue.

## Typography

**Display Font:** Unbounded (weights 400/600/700/800/900), with `ui-sans-serif, system-ui, sans-serif` fallback.
**Body Font:** Inter, with the same system fallback.

**Character:** Unbounded is a geometric, heavy-footed display face that reads as automotive-brand confident at large sizes; Inter stays completely neutral underneath it so the display face carries all the personality. Every `h1`–`h4` and anything carrying `.font-display` gets `letter-spacing: -0.01em` globally (set in `globals.css`), tightening the display face at scale.

### Hierarchy
- **Display** (extrabold/800, `clamp(2.25rem,6vw,5rem)`, `leading-[0.98]`): hero `h1` only.
- **Headline** (bold/700, `text-4xl md:text-5xl lg:text-6xl`, `leading-[1.02]`): every `SectionHeading` title and section-level `h2`.
- **Title** (bold/700, `text-lg`–`text-2xl`): sub-items inside a divider list (lesson names, WhyUs secondary reasons, FAQ questions).
- **Body** (regular/400, `text-sm`–`text-lg`, `leading-relaxed`): paragraph copy, capped with a `max-w` (`max-w-xl`, `max-w-md`, `max-w-lg`) rather than a fixed ch-count — the asymmetric grid column width does the line-length job instead.
- **Label** (semibold/600, `text-xs`, `tracking-[0.2em]` or `tracking-wide`, uppercase): button text and footer column headings only. Never set as a standalone element above a heading (see Do's and Don'ts).

### Named Rules
**The No-Kicker Rule.** No small-caps/eyebrow label sits above a heading anywhere in the shipped build. `SectionHeading` goes straight from section ground to `h2`; uppercase label styling is reserved for buttons and footer column headers, never used as a kicker. This was a confirmed correction from an earlier draft that used eyebrows; it is binding, not a style choice up for revisiting per-surface.

## Layout

Everything sits inside `Container`: `max-w-[1400px]`, `px-6 md:px-10`, centered. Section vertical rhythm is `py-24` for standard content sections, with one compact exception (`TrustStrip`, `py-14`) used specifically for a dense three-up trust strip directly under the hero.

Grids are asymmetrical by default: hero is `lg:grid-cols-[1.05fr_0.95fr]`, the service-area teaser is `lg:grid-cols-[0.9fr_1.1fr]`. Neither column is ever a plain `1fr 1fr` 50/50 split in a hero or feature section. Where content repeats (lesson list, WhyUs reasons, testimonials, FAQ), the pattern is a hairline-divider list (`divide-y divide-line-on-{dark,light}` with a `border-t` on the container) laid out as `md:grid-cols-[1fr_1fr]` rows, not a card grid — there is no `grid grid-cols-3 gap-6` repeating-card pattern anywhere in the shipped sections.

Section grounds alternate: `Hero` (navy-deep) → `TrustStrip` (paper) → `DriveReadyTeaser` (graphite) → `LessonsOverview` (paper) → `WhyUs` (navy-deep) → `LearningJourney`/`ServiceAreaTeaser` (graphite) → `Testimonials` (paper) → `Faq` → `FinalCta` (lime, inverted). The alternation is the structuring device in place of card borders or shadows — ground color change marks a new section, not a boxed container.

## Elevation & Depth

The system is flat by default; no structural drop-shadows on cards, sections, or containers. Depth is conveyed by two things instead: (1) ground-color alternation between sections, and (2) soft, large-radius blurred color blobs (`blur-3xl`, low opacity, `rounded-full`) used purely as atmospheric accents behind hero/CTA content — never as a container's own shadow.

The one shadow in the system is a colored glow under the primary lime button (`box-shadow: 0 10px 24px -10px rgba(198,255,61,0.55)`), which reads as a glow/emphasis cue tied to the accent color, not a structural elevation shadow. It is deliberately soft and diffuse. A decorative hard, zero-offset button shadow was caught and corrected during finish review — flat hard-edged shadows have no place in this system; if a shadow appears, it must be a soft, color-tinted glow like the one above.

### Shadow Vocabulary
- **Accent glow** (`box-shadow: 0 10px 24px -10px rgba(198,255,61,0.55)`): primary/solid-dark buttons and the enquiry form's submit button only.

### Named Rules
**The Glow-Not-Lift Rule.** The only permitted shadow is a soft, accent-colored glow under a lime-filled element. No neutral/black drop shadow, no hard offset, no card elevation.

## Shapes

Buttons and pill-shaped CTAs are fully rounded (`rounded-full`, 9999px) — this is the one recurring geometric signature carried through every CTA variant, the mobile CTA bar, and the enquiry form's submit button. Raised content panels (the enquiry form's success state) use a large, soft radius (`rounded-3xl`, 24px); form inputs use a smaller radius (`rounded-xl`, 12px). There is no sharp-cornered (0px radius) surface anywhere, and no card component with its own border + shadow + radius combination — the hairline-divider list (Layout) replaces that role entirely. The 3D hero scene and its SVG fallback use hard-edged automotive geometry (boxes, cylinders, simple polygons) deliberately contrasting with the soft, pill-and-rounded UI chrome around it — the vehicle is engineered-looking; the interface around it is soft.

## Components

### Buttons
- **Shape:** fully pill-rounded (`rounded-full`), `px-7 py-3.5`, `font-display font-semibold text-sm uppercase tracking-wide`.
- **Primary** (`button-primary`): lime fill, navy-deep text, accent glow shadow. Hover fills `lime-deep`. Used for the one primary action per view (book a lesson, enter Drive Ready, send enquiry).
- **Secondary** (`button-secondary`): transparent, paper text, `border-paper/40`; hover shifts border and text to lime. Used for the hero's second CTA and other dark-ground secondary actions.
- **Ghost Dark** (`ghost-dark`): transparent, navy text/border on a *light* ground; hover inverts to a solid navy fill with paper text. Used for light-ground secondary actions (e.g. "View all lessons").
- **Ghost Light** (`ghost-light`): transparent, paper text/border on a dark ground; hover inverts to a solid paper fill with navy text. The dark-ground counterpart to ghost-dark.
- **Solid Dark** (`solid-dark`): navy-deep fill, paper text, hover to navy. Used specifically where a dark-colored button needs to sit on the *lime* `FinalCta` ground — an inverted-ground primary action.

**The Variant-Not-Override Rule.** Button variants are mutually exclusive Tailwind class bundles chosen via the `variant` prop — never combine a variant with an extra `className` that tries to override its background/text color. Tailwind utility ordering does not reliably let a later override class beat a variant's own classes, so a conflicting override can silently lose. `solid-dark` exists for exactly this reason: an earlier attempt to force `ghost-dark` into a dark-fill button via override classes was unreliable, and the fix was adding `solid-dark` as its own first-class variant. When a surface needs a color combination no existing variant covers, add a new named variant to `Button.tsx` rather than overriding one via `className`.

### Inputs / Fields
- **Style:** `rounded-xl` (12px), `border border-line-on-dark`, `bg-navy-deep` fill, `text-paper`, placeholder at `text-metal-dim`. Used even on light-ground pages — the enquiry form keeps its own dark field styling regardless of section ground.
- **Focus:** border shifts to `lime` (`focus:border-lime`); no glow/ring, just the border color change, consistent with the global `:focus-visible` treatment (lime 2px outline, 3px offset) used on interactive elements.
- **Labels:** uppercase, `text-xs font-semibold tracking-wide text-metal`, placed above the field — this is the one place uppercase label styling appears outside buttons, and it is a field label, never a section kicker.

### Navigation
- **Navbar:** sticky, `bg-navy-deep/85` with `backdrop-blur-md`, `border-b border-line-on-dark`. Logo is the wordmark "McCaffery's" with a lime full-stop. Links are `text-paper/80`, hover to lime, no underline. A primary button sits at the far right (desktop) collapsing to a hamburger + slide-down panel below `lg`.
- **Mobile CTA Bar:** a fixed, two-button bottom bar (`lg:hidden`) — "Call Now" (ghost pill) and "Book" (primary pill) — always available below the lg breakpoint, independent of scroll position.
- **Footer:** three-column asymmetric grid (`1.3fr 1fr 1fr`) on navy-deep, same uppercase-tracked column headers as field labels, hairline top border separating the legal line.

### FAQ Accordion
A hairline-divider list (`border-t`/`border-b` per item, not individual cards) where the open state is marked by an inline SVG plus-icon rotating 45° into an X — no chevron glyph, no icon font. Only one item opens by default (`openIndex` initialized to 0); the system does not default to fully collapsed.

### Signature 3D Scene (Hero + Drive Ready)
The hero's `HeroScene` renders a low-poly car (slate-blue metallic body `#6b7890`, metalness 0.65/roughness 0.25; dark cabin `#2a3442`, metalness 0.55/roughness 0.18) with lime emissive accent stripes, white emissive headlight cubes, and a scrolling lime-dashed road, lit by `ambientLight` + `hemisphereLight` + two `directionalLight`s + one lime `pointLight`, with navy fog. `DriveReadyScene` (the `/drive-ready` scroll-driven scenario walkthrough) reuses the same car geometry/material and the same lighting rig across five scenario stations (roundabout, intersection, lane change, parallel parking, road signs), with scenario-specific glow elements that ramp `emissiveIntensity`/opacity as each station is scrolled into view. `HeroStatic` is a hand-drawn SVG fallback (shown under `prefers-reduced-motion` or pre-mount) that mirrors the same palette and silhouette so the degraded experience still reads as the same world.

**The No-Remote-Environment Rule.** Lighting is built entirely from local Three.js light primitives (ambient, hemisphere, directional, point). Do not add drei's `<Environment preset=...>` or any other remote-fetched HDR/IBL map to a production scene — fetching one over the network previously caused the entire canvas to silently stay blank in this environment. Every light in every 3D scene must be a local primitive.

## Do's and Don'ts

### Do:
- **Do** keep lime to CTAs, one active state per interactive group, and the 3D scene's glow — not section backgrounds (except the single inverted `FinalCta`).
- **Do** use `rounded-full` pill buttons for every CTA, and reach for a new named `Button` variant (not an override `className`) when a surface needs a color combination none of the five existing variants cover.
- **Do** build repeating content as a hairline `divide-y`/`border-t` list, laid out in asymmetric or unequal-fraction grid columns.
- **Do** alternate section ground color (navy-deep / graphite / paper) as the primary structuring device between sections.
- **Do** author icons as inline SVG with `currentColor` strokes; keep every 3D scene's lighting to local primitives only.
- **Do** respect `prefers-reduced-motion` and the `?motion=off` escape hatch for every entrance animation and the hero's 3D-vs-static swap.

### Don't:
- **Don't** place a small-caps/eyebrow "kicker" label above a section heading — `SectionHeading` goes straight to the headline; uppercase label styling is reserved for buttons, form field labels, and footer column headers.
- **Don't** build a repeating-content section as a uniform rounded-card grid (`grid grid-cols-3 gap-6` of bordered/shadowed boxes) — use the hairline-divider list instead.
- **Don't** use a unicode glyph, emoji, or icon-font character as an icon anywhere; every icon is a hand-authored inline SVG.
- **Don't** add a hard-edged, zero-offset, or neutral/black drop shadow to any surface — the system's only shadow is the soft lime-tinted glow on filled accent buttons.
- **Don't** add `<Environment preset=...>` or any other remote-fetched HDR/environment map to a Three.js scene in this project.
- **Don't** override a `Button` variant's color classes via an extra `className` — add a new variant instead; Tailwind's class ordering does not reliably let the override win.

## Photography & icons (added after the Phase 5-8 pass)

- **Photography**: real, verified, royalty-free stock photography (Unsplash License) lives in `src/lib/images.ts` — every entry was downloaded and visually checked before use (never trust a photo ID from memory without viewing it first; two mix-ups happened this way and both shipped briefly before being caught). Use `ParallaxImage` (`src/components/ParallaxImage.tsx`) to place any photo — it handles the subtle scroll-parallax drift that's this system's one motion signature for imagery, consistently applied full-bleed (section dividers, hero backdrop) or in a `rounded-3xl overflow-hidden` frame (half-width grid placements).
- **`ParallaxImage` priority rule**: pass `priority` on any large, likely-above-the-fold, or full-viewport-height image. Next's own LCP auto-detection can render `loading="eager"` server-side regardless of the prop you pass, while the client re-render computes `loading="lazy"` — a real hydration mismatch, not cosmetic. Setting `priority` explicitly on these images keeps server and client in agreement; it was missing on two divider images and caused console hydration warnings until fixed.
- **Icons**: `lucide-react` is the icon library for generic UI glyphs (phone, map pin, menu/close, check, plus, arrow) — don't hand-roll an SVG for something Lucide already has a clean version of. Brand marks Lucide doesn't ship (e.g. Facebook) stay hand-authored inline SVG. Scenario-specific/thematic icons (the Drive Ready roundabout/intersection/lane-change glyphs) stay hand-authored too, since no icon library has those.
- **`AnimatedHeadline`** (`src/components/AnimatedHeadline.tsx`): the one "text enters as masked lines" treatment, reserved for a page's single H1 thesis moment (currently just the homepage hero) — not applied to every heading, which would dilute it into a tic.
- **Header**: `Navbar` is transparent at scroll position 0 and crossfades to the solid `bg-navy-deep/85` treatment past a 40px scroll threshold (every page's first section is a dark hero, so this works site-wide). The mobile menu toggle crossfades to solid too, so the open panel is never see-through.

## Known environment gotchas (don't reintroduce)

- **Never enable Next.js's experimental `cacheComponents` / `partialPrefetching` flags on this project.** They shipped enabled by `create-next-app`'s default template and caused entire Reveal-wrapped sections on some routes (reproduced on `/about`) to silently render blank on a direct page load — content was present in the server payload but never painted client-side, with no console error. Disabling both flags in `next.config.ts` fixed it immediately and reproducibly. If a future Next.js upgrade re-enables something similar by default, treat any "page loads mostly blank, server HTML has the content" report as this bug first.
- **A client-only (`dynamic(..., { ssr: false })`) component has zero server-rendered output by definition** — on a throttled connection (mobile emulation, slow 3G) there's a real gap before its JS loads, during which its mount point is genuinely empty, not just slow. For the hero's 3D scene this is fixed by rendering `HeroStatic` (plain SSR'd SVG, no `"use client"`) directly in `Hero.tsx` as a base layer *underneath* `HeroSceneClient`, so there's never a blank gap — the client-only piece just visually replaces the static one once it mounts. Apply the same pattern to any future client-only/`ssr:false` component that sits in a hero or other immediately-visible position.
