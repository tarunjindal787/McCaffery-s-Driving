// Single source of truth for McCaffery's Driving School business facts.
// Only fields marked `confirmed` come from the business directly — everything
// else is a clearly-labeled placeholder. See OWNER-REVIEW.md before launch.

export const business = {
  name: "McCaffery's Driving School",
  phone: "(02) 4735 4368",
  phoneHref: "tel:+61247354368",
  address: {
    street: "27 Annett Street",
    suburb: "Emu Plains",
    state: "NSW",
    postcode: "2750",
    country: "Australia",
  },
  facebook: "https://www.facebook.com/McCafferysDrivingSchool/",
  serviceAreas: ["Emu Plains", "Penrith", "Lower Mountains"] as const,
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/driving-lessons", label: "Driving Lessons" },
  { href: "/drive-ready", label: "Drive Ready" },
  { href: "/about", label: "About" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
] as const;

export const legalNav = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms and Conditions" },
] as const;

export type LessonService = {
  slug: string;
  name: string;
  summary: string;
  benefits: string[];
  forWho: string;
};

export const lessonServices: LessonService[] = [
  {
    slug: "beginner-driving-lessons",
    name: "Beginner Driving Lessons",
    summary:
      "Your first time behind the wheel, taught patiently from the basics: controls, observation, and low-stress streets before anything busier.",
    benefits: [
      "Starts in quiet, low-traffic streets around Emu Plains",
      "Builds core car control before any complex situations",
      "Paced to your comfort, not a fixed script",
    ],
    forWho: "Complete beginners and first-time L-plate learners.",
  },
  {
    slug: "learner-driver-training",
    name: "Learner Driver Training",
    summary:
      "Structured lessons that progressively cover the full range of driving situations you'll meet around Penrith and the Lower Mountains.",
    benefits: [
      "Roundabouts, intersections, lane changes and merging",
      "Progress tracked lesson to lesson",
      "Local roads you'll actually be tested and driving on",
    ],
    forWho: "L-plate learners building toward their P1 test.",
  },
  {
    slug: "driving-test-preparation",
    name: "Driving Test Preparation",
    summary:
      "Targeted lessons in the weeks before your test — mock assessments, common fail points, and route-specific practice.",
    benefits: [
      "Mock test runs with honest feedback",
      "Focus on the manoeuvres that most often cost points",
      "Confidence check-in before test day",
    ],
    forWho: "Learners with a test booked who want to arrive ready.",
  },
  {
    slug: "refresher-driving-lessons",
    name: "Refresher Driving Lessons",
    summary:
      "Licensed but out of practice? Rebuild comfort behind the wheel without judgement, at your own pace.",
    benefits: [
      "No assumptions about what you remember",
      "Rebuild confidence on familiar local roads first",
      "Useful after a break, a move, or a licence conversion",
    ],
    forWho: "Licensed drivers returning after time away from the wheel.",
  },
  {
    slug: "confidence-building-lessons",
    name: "Confidence-Building Lessons",
    summary:
      "For nervous drivers — whatever the cause. We slow down, talk through what's actually happening, and rebuild trust in your own judgement.",
    benefits: [
      "Calm, unhurried instruction style",
      "Addresses specific fears directly (roundabouts, highways, parking)",
      "No pressure to progress faster than feels right",
    ],
    forWho: "Anyone whose confidence doesn't match their licence.",
  },
  {
    slug: "practical-road-skills",
    name: "Practical Road Skills",
    summary:
      "The skills that don't come up until you need them: parallel parking, reverse parking, hill starts, highway merging.",
    benefits: [
      "Dedicated practice on specific manoeuvres",
      "Real car parks and streets, not just cones",
      "Repeat until it's muscle memory, not memorised steps",
    ],
    forWho: "Learners and licensed drivers wanting specific skills sharpened.",
  },
];

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "Which areas do you cover?",
    answer:
      "We're based in Emu Plains and teach across Emu Plains, Penrith and the Lower Mountains. Get in touch if you're just outside these areas — we may still be able to help.",
  },
  {
    question: "Do you teach complete beginners?",
    answer:
      "Yes — Beginner Driving Lessons are one of our core lesson types, built for first-time learners starting from the basics, paced to your comfort rather than a fixed script.",
  },
  {
    question: "Can you help nervous drivers?",
    answer:
      "Yes. Confidence-building is one of our core lesson types, taught at a pace that respects where you're starting from, not where a syllabus assumes you should be.",
  },
  {
    question: "How many lessons might I need?",
    answer:
      "It depends entirely on your starting point and goals. Try the Drive Ready confidence check for a personalised starting estimate, or ask us directly when you enquire.",
  },
  {
    question: "What do lessons cost?",
    answer:
      "Contact us for current lesson pricing — rates depend on lesson type and package. See our Pricing page for the package structure.",
  },
  {
    question: "How do I book?",
    answer:
      "Use the Book a Lesson page, or call us directly on (02) 4735 4368 — whichever is easier for you.",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  context: string;
};

// PLACEHOLDER — no real testimonials supplied yet. Replace before launch.
export const testimonials: Testimonial[] = [
  {
    quote:
      "[Placeholder testimonial — replace with a real student quote before launch.]",
    name: "Placeholder name",
    context: "Placeholder: lesson type / suburb",
  },
  {
    quote:
      "[Placeholder testimonial — replace with a real student quote before launch.]",
    name: "Placeholder name",
    context: "Placeholder: lesson type / suburb",
  },
  {
    quote:
      "[Placeholder testimonial — replace with a real student quote before launch.]",
    name: "Placeholder name",
    context: "Placeholder: lesson type / suburb",
  },
];
