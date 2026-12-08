# Owner Review — Before Launch

This site was built without inventing any business fact that wasn't given
directly. Everything below is either a placeholder that needs real content,
or a decision that needs the owner's confirmation, before this goes live.

## Confirmed and used as-is

- Business name: McCaffery's Driving School
- Address: 27 Annett Street, Emu Plains NSW 2750, Australia
- Phone: (02) 4735 4368
- Service areas: Emu Plains, Penrith, Lower Mountains
- Facebook: https://www.facebook.com/McCafferysDrivingSchool/

## Needs real content before launch

- **Pricing** (`/pricing`, homepage, Driving Lessons page): every price is
  replaced with "Contact us for current lesson pricing" — no price was
  invented anywhere. Real prices and package inclusions need to be supplied.
- **Testimonials** (homepage "What our students say"): three placeholder
  quotes, clearly marked as placeholder in the code. Replace with real
  student testimonials (with permission to publish).
- **About page story** (`/about`): the owner's own story of how/why the
  school started is left as an explicit placeholder — it was not invented.
- **Instructor & vehicle photography**: no real photos of McCaffery's own
  instructors, students, or vehicle were supplied. The site uses verified,
  genuine, royalty-free stock photography (Unsplash License — free to use,
  no attribution legally required) for atmosphere and storytelling instead —
  including real photos of the actual Blue Mountains (Three Sisters,
  Katoomba) for the Lower Mountains service area, and generic road/driving
  photography elsewhere (see `src/lib/images.ts` for the full list and
  photographer credits). None of it is presented as a photo of McCaffery's
  own people or vehicle. A placeholder box on the About page flags where
  real instructor/vehicle photos should go once supplied — swap the stock
  photography for real photography as it becomes available.
- **Lesson durations and exact package inclusions**: not specified anywhere;
  the Pricing page says these are "confirmed when you enquire."
- **Pickup policy**: the Service Areas and FAQ copy avoids promising a
  specific pickup radius or locations, since this wasn't confirmed. Update
  once the real policy is known.
- **Years in business, instructor names/qualifications, credentials**: not
  stated anywhere on the site, since none were supplied.

## Needs a technical decision before launch

- **Booking and contact forms**: fully built (all fields, validation,
  privacy notice, confirmation state) and wired to send email via Resend —
  but no `RESEND_API_KEY` / `ENQUIRY_TO_EMAIL` is configured in this
  environment. Right now, submitting either form shows an honest fallback
  message ("online enquiries aren't connected yet — please call us") rather
  than falsely claiming the message was sent. To go live with working forms:
  1. Create a Resend account and verify a sending domain.
  2. Set `RESEND_API_KEY` and `ENQUIRY_TO_EMAIL` as environment variables on
     whatever host the site is deployed to.
  3. Re-test both forms end-to-end once configured.
- **Google Maps embed** (`/contact`): uses a no-API-key embed URL built from
  the business address. If it doesn't render in some environments (ad
  blockers, strict corporate networks), there's a visible "Open in Google
  Maps" fallback link over it — no action needed unless a different map
  provider is preferred.

- **Privacy Policy and Terms & Conditions** (`/privacy-policy`,
  `/terms-and-conditions`): generic, reasonable template text — explicitly
  labeled as templates needing review by a qualified professional before
  being relied on. The Terms page has two placeholders (cancellation policy,
  payment method/timing) that need the business's actual policy filled in.
- **Site domain**: SEO metadata (Open Graph, sitemap, robots.txt) currently
  points at a placeholder domain (`mccafferysdrivingschool.com.au`) since no
  real domain was confirmed. Set the `NEXT_PUBLIC_SITE_URL` environment
  variable to the real domain once one is registered, or update
  `src/lib/structuredData.ts` directly.

## Signature feature notes

- **Drive Ready** (`/drive-ready`) is explicitly an informal, interactive
  self-check — the copy says so directly ("not a certified driving
  assessment"). The "My Driving Progress" dashboard on that page uses
  clearly-labeled sample data for a fictional learner; it is not connected
  to any real student records.
