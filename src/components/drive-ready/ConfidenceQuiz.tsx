"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ArrowLeft, Check, Sparkles } from "lucide-react";
import { Button } from "@/components/Button";
import { lessonServices } from "@/lib/business";

type Question = {
  prompt: string;
  options: { label: string; score: number }[];
};

const questions: Question[] = [
  {
    prompt: "Have you driven a car before?",
    options: [
      { label: "No, never", score: 0 },
      { label: "A little, always supervised", score: 1 },
      { label: "Yes, but I get nervous", score: 2 },
      { label: "Yes, I'm fairly confident but rusty", score: 3 },
    ],
  },
  {
    prompt: "How comfortable are you with roundabouts?",
    options: [
      { label: "I'd avoid them if I could", score: 0 },
      { label: "A bit unsure, especially multi-lane ones", score: 1 },
      { label: "Mostly fine", score: 2 },
      { label: "Very comfortable", score: 3 },
    ],
  },
  {
    prompt: "Can you confidently park a car?",
    options: [
      { label: "Not really, especially parallel parking", score: 0 },
      { label: "Sort of, it takes me a few tries", score: 1 },
      { label: "Yes, most of the time", score: 2 },
      { label: "Yes, consistently", score: 3 },
    ],
  },
  {
    prompt: "Are you preparing for your driving test?",
    options: [
      { label: "Yes, it's booked", score: 2 },
      { label: "Yes, but not booked yet", score: 1 },
      { label: "No, I'm already licensed", score: 3 },
      { label: "Not sure yet", score: 0 },
    ],
  },
  {
    prompt: "Which best describes you right now?",
    options: [
      { label: "Complete beginner", score: 0 },
      { label: "Learner building experience", score: 1 },
      { label: "Nervous or returning driver", score: 1 },
      { label: "Licensed, want to sharpen specific skills", score: 3 },
    ],
  },
];

const MAX_SCORE = questions.reduce(
  (sum, q) => sum + Math.max(...q.options.map((o) => o.score)),
  0
);

type Result = {
  level: string;
  blurb: string;
  focusAreas: string[];
  lessons: string[];
};

function resultFor(score: number): Result {
  const pct = score / MAX_SCORE;
  if (pct < 0.3) {
    return {
      level: "Starting Out",
      blurb:
        "You're at the very beginning — and that's a completely normal place to start. Lessons will focus on core car control before anything busier.",
      focusAreas: ["Basic vehicle control", "Quiet-street observation", "Building initial confidence"],
      lessons: ["beginner-driving-lessons", "confidence-building-lessons"],
    };
  }
  if (pct < 0.55) {
    return {
      level: "Building Confidence",
      blurb:
        "You've got some experience, but roundabouts, parking or general nerves are still holding you back. We'll work through those directly.",
      focusAreas: ["Roundabouts & intersections", "Parking manoeuvres", "Confidence under pressure"],
      lessons: ["confidence-building-lessons", "learner-driver-training", "practical-road-skills"],
    };
  }
  if (pct < 0.8) {
    return {
      level: "Nearly There",
      blurb:
        "You're close to test-ready or already quite capable. Lessons now should sharpen specific weak points and build exam-day composure.",
      focusAreas: ["Mock test routes", "Common fail points", "Fine-tuning manoeuvres"],
      lessons: ["driving-test-preparation", "practical-road-skills"],
    };
  }
  return {
    level: "Test Ready",
    blurb:
      "You're driving with real confidence. A short refresher or test-prep session should be all you need before you're fully road-ready.",
    focusAreas: ["Test-day mock run", "Edge-case scenarios", "Final confidence check-in"],
    lessons: ["driving-test-preparation", "refresher-driving-lessons"],
  };
}

export default function ConfidenceQuiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);
  const reducedMotion = useReducedMotion();

  const result = useMemo(() => {
    if (!finished) return null;
    const score = answers.reduce((a, b) => a + b, 0);
    return resultFor(score);
  }, [finished, answers]);

  function choose(score: number) {
    const next = [...answers, score];
    setAnswers(next);
    if (step + 1 >= questions.length) {
      setFinished(true);
    } else {
      setStep(step + 1);
    }
  }

  function goBack() {
    if (step === 0) return;
    setAnswers((a) => a.slice(0, -1));
    setStep((s) => s - 1);
  }

  function restart() {
    setStep(0);
    setAnswers([]);
    setFinished(false);
  }

  if (finished && result) {
    const pct = Math.round((answers.reduce((a, b) => a + b, 0) / MAX_SCORE) * 100);
    const matchedLessons = lessonServices.filter((l) => result.lessons.includes(l.slug));

    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: reducedMotion ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-[2rem] bg-cream p-8 md:p-12 shadow-[0_18px_50px_-24px_rgba(48,54,48,0.25)]"
      >
        <div className="flex items-center gap-2">
          <motion.span
            initial={{ scale: 0, rotate: -15 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.4, delay: reducedMotion ? 0 : 0.15, ease: [0.34, 1.56, 0.64, 1] }}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-sunshine/50 text-charcoal"
          >
            <Sparkles size={16} strokeWidth={2.25} />
          </motion.span>
          <p className="font-warm-display text-sm font-semibold text-green-deep">
            Your next step
          </p>
        </div>
        <h3 className="mt-2 font-warm-display font-bold text-2xl md:text-3xl text-charcoal max-w-lg">
          Your next step towards confident driving.
        </h3>

        <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-sunshine/40 px-4 py-1.5">
          <span className="font-warm-display text-sm font-semibold text-charcoal">{result.level}</span>
        </div>

        <div className="mt-6 h-2.5 w-full overflow-hidden rounded-full bg-charcoal/10">
          <div
            className="h-full rounded-full bg-green transition-all duration-700"
            style={{ width: `${pct}%` }}
          />
        </div>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-charcoal/70">
          {result.blurb}
        </p>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-charcoal/55">
          Keep going — confidence grows with experience, not perfection.
        </p>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <p className="font-warm-display font-semibold text-sm text-charcoal mb-3">
              Areas to focus on
            </p>
            <ul className="space-y-2 text-sm text-charcoal/70">
              {result.focusAreas.map((a) => (
                <li key={a} className="flex gap-2">
                  <Check size={15} strokeWidth={2.5} className="mt-0.5 flex-none text-green" />
                  {a}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-warm-display font-semibold text-sm text-charcoal mb-3">
              Suggested lessons
            </p>
            <ul className="space-y-2 text-sm text-charcoal/70">
              {matchedLessons.map((l) => (
                <li key={l.slug} className="flex gap-2">
                  <Check size={15} strokeWidth={2.5} className="mt-0.5 flex-none text-green" />
                  {l.name}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-8 text-xs text-charcoal/45">
          This is an informal self-check, not a certified driving assessment
          — your instructor will confirm the right plan at your first
          lesson.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button href="/book-a-lesson" variant="warm-primary">
            Book a Driving Lesson
          </Button>
          <Button variant="warm-outline" onClick={restart}>
            Retake the check
          </Button>
        </div>
      </motion.div>
    );
  }

  const q = questions[step];

  return (
    <div className="rounded-[2rem] bg-cream p-8 md:p-12 shadow-[0_18px_50px_-24px_rgba(48,54,48,0.25)]">
      <div className="flex gap-2 mb-8">
        {questions.map((_, i) => (
          <span
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-colors ${i <= step ? "bg-green" : "bg-charcoal/10"}`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: reducedMotion ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-warm-display text-sm font-semibold text-charcoal/45 mb-3">
            Question {step + 1} of {questions.length} &middot; take your time
          </p>
          <h3 className="font-warm-display font-bold text-2xl md:text-3xl text-charcoal max-w-lg">
            {q.prompt}
          </h3>
          <p className="mt-2 text-sm text-charcoal/50">
            There&rsquo;s no pressure to get everything right.
          </p>

          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {q.options.map((opt) => (
              <button
                key={opt.label}
                onClick={() => choose(opt.score)}
                className="rounded-2xl border border-line-on-cream bg-cream-soft px-5 py-4 text-left text-sm font-medium text-charcoal/80 transition-colors hover:border-green hover:bg-green/10 hover:text-charcoal"
              >
                {opt.label}
              </button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {step > 0 ? (
        <button
          type="button"
          onClick={goBack}
          className="mt-7 inline-flex items-center gap-1.5 font-warm-display text-sm font-semibold text-charcoal/55 hover:text-green transition-colors"
        >
          <ArrowLeft size={15} strokeWidth={2.25} />
          Back
        </button>
      ) : null}
    </div>
  );
}
