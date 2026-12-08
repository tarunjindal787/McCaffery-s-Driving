# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

McCaffery's Driving School serves general learner drivers across Emu Plains, Penrith, and the Lower Mountains, NSW — not a single niche. Three overlapping situations recur:

- Teen learners working from L-plates through to their P1 test, who need a clear path and test-readiness confidence.
- Nervous or returning adult drivers rebuilding confidence after a long break or a bad prior experience, who need reassurance more than technique drills.
- Overseas license holders converting to a local license, who need NSW-specific road rules and local hazard perception (roundabouts, give-way rules) more than raw driving basics.

A prospective student in any of these groups typically arrives comparing several local driving schools, unsure of their own skill level, and wanting a low-friction way to understand what lessons they actually need before committing to book.

## Product Purpose

A marketing-and-booking website whose job is to convert a comparison-shopping visitor into a booked lesson enquiry, while honestly representing a real local driving school (not a national franchise). Success is a completed booking/contact enquiry, with secondary success being a visitor self-assessing their skill level and understanding a suggested lesson pathway before they ever talk to an instructor.

## Positioning

Per direct competitor research (`research/competitor-analysis.md`) covering 9 real competing driving-school sites in the Penrith/Western Sydney area: most competitors hide pricing, offer only one booking path (phone-only or a third-party scheduler with no fallback), and do not substantively claim the Emu Plains/Lower Mountains area in their copy despite operating nearby.

McCaffery's mechanism a competitor could not truthfully copy without doing the same work: an interactive "Drive Ready" self-assessment (3D scenario walkthrough + confidence quiz) that tells a visitor what to practise *before* they book, paired with transparent pricing language and both a native enquiry form and click-to-call — not a single-channel booking funnel.

## Operating Context

- Lessons are delivered in-person, presumably with pickup/drop-off somewhere in the service area (exact pickup policy unconfirmed — see Evidence on Hand).
- Primary channels today are phone and Facebook; this website is a new acquisition channel, not a replacement for either.
- The business is local and single-location (27 Annett Street, Emu Plains NSW 2750), not a multi-branch franchise.

## Capabilities and Constraints

- Confirmed real facts: business name, address, phone number ((02) 4735 4368), service areas (Emu Plains, Penrith, Lower Mountains), and Facebook page URL. Everything else about the business (pricing, instructor identity/qualifications, years operating, fleet/vehicle, testimonials, real photography, exact lesson curriculum) is explicitly unconfirmed.
- Per direct instruction, no unconfirmed fact is invented anywhere on the site; every such gap is a clearly labeled placeholder the owner fills in before launch (tracked in `OWNER-REVIEW.md`).
- No production form backend is configured in this environment (no `RESEND_API_KEY`) — the booking/contact forms must degrade gracefully to a "please call us" fallback rather than falsely claiming an enquiry was sent.
- The "Drive Ready" 3D scene, confidence quiz, and progress dashboard are explicitly scoped as an interactive self-assessment / demo experience, not a certified driving test or a real backend-tracked student record — copy must not overstate this.

## Brand Commitments

- Business name: McCaffery's Driving School.
- No existing logo, tagline, brand guide, or photography has been supplied; visual identity is being created fresh for this project (see DESIGN.md once written).

## Evidence on Hand

- Confirmed: address, phone, service-area suburbs, Facebook URL (all given directly by the business).
- Not on hand, explicitly not to be invented: pricing/packages, instructor bios/qualifications/years in business, testimonials, real student photos or video, exact pickup-location policy.
- `research/competitor-analysis.md`: direct research findings on 9 of 10 named local competitors (one, Odette Driving School, could not be verified — no working website found).

## Product Principles

1. Never state a business fact (price, experience, testimonial, credential) that hasn't been confirmed — placeholder and flag instead.
2. Give every visitor two live paths to act: a native enquiry/booking form and click-to-call — never funnel through a single channel.
3. Let the Drive Ready experience do real diagnostic work (scenario education + an honest confidence read), not decorative 3D for its own sake.
4. Own the Emu Plains / Lower Mountains service area explicitly in copy and structure — competitor research shows this is genuinely underclaimed locally.
5. Serve all three learner situations (teen/first-time, nervous/returning adult, overseas-license conversion) without the copy reading as niche to any one of them.

## Accessibility & Inclusion

No specific accessibility standard was mandated; build to ordinary WCAG-conscious defaults (contrast, keyboard access, `prefers-reduced-motion` support for the 3D/animated Drive Ready experience) given the broad general-public audience.
