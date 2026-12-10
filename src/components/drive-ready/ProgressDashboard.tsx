import ProgressRing from "./ProgressRing";

const skills = [
  { name: "Vehicle control", status: "mastered" as const },
  { name: "Roundabouts", status: "mastered" as const },
  { name: "Intersections", status: "in-progress" as const },
  { name: "Parallel parking", status: "in-progress" as const },
  { name: "Highway merging", status: "not-started" as const },
  { name: "Night driving", status: "not-started" as const },
];

const milestones = [
  { date: "Lesson 1", title: "First time behind the wheel" },
  { date: "Lesson 4", title: "First unsupervised roundabout" },
  { date: "Lesson 7", title: "Clean reverse-parallel park" },
  { date: "Lesson 9", title: "First highway merge" },
];

const statusStyle: Record<string, string> = {
  mastered: "bg-green",
  "in-progress": "bg-sunshine",
  "not-started": "bg-charcoal/15",
};

const statusLabel: Record<string, string> = {
  mastered: "Mastered",
  "in-progress": "In progress",
  "not-started": "Not started",
};

export default function ProgressDashboard() {
  const lessonsCompleted = 7;
  const lessonsTotal = 12;
  const pct = Math.round((lessonsCompleted / lessonsTotal) * 100);

  return (
    <div className="rounded-[2rem] bg-cream p-8 md:p-12 shadow-[0_18px_50px_-24px_rgba(48,54,48,0.25)]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-warm-display font-bold text-xl text-charcoal">
          Sam&rsquo;s learning progress
        </p>
        <span className="rounded-full bg-sunshine/40 px-3 py-1 text-xs font-warm-display font-semibold text-charcoal">
          Sample data
        </span>
      </div>
      <p className="mt-2 max-w-md text-sm text-charcoal/55">
        A preview of what your own progress view looks like once you&rsquo;re
        booked in — this is sample data for a fictional learner, not a real
        student.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="font-warm-display font-semibold text-sm text-charcoal/50 mb-4">
            Lessons completed
          </p>
          <div className="flex items-center gap-5">
            <div className="relative flex-none">
              <ProgressRing pct={pct} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-warm-display font-bold text-2xl text-charcoal">{pct}%</span>
              </div>
            </div>
            <p className="font-warm-display font-bold text-3xl text-charcoal">
              {lessonsCompleted}
              <span className="text-charcoal/35 text-xl"> / {lessonsTotal}</span>
            </p>
          </div>

          <p className="font-warm-display font-semibold text-sm text-charcoal/50 mt-10 mb-3">
            Next learning goal
          </p>
          <p className="text-base text-charcoal/75 max-w-xs">
            Confident highway merging ahead of the practical test booking.
          </p>
        </div>

        <div>
          <p className="font-warm-display font-semibold text-sm text-charcoal/50 mb-4">
            Skills developed
          </p>
          <ul className="space-y-3">
            {skills.map((s) => (
              <li
                key={s.name}
                className="flex items-center justify-between gap-4 border-b border-line-on-cream pb-3 last:border-0"
              >
                <span className="text-sm text-charcoal/80">{s.name}</span>
                <span className="flex items-center gap-2 text-xs text-charcoal/45">
                  <span className={`h-2 w-2 rounded-full ${statusStyle[s.status]}`} />
                  {statusLabel[s.status]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-10 border-t border-line-on-cream pt-8">
        <p className="font-warm-display font-semibold text-sm text-charcoal/50 mb-5">
          Milestones
        </p>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {milestones.map((m) => (
            <li key={m.date} className="flex items-start gap-3">
              <span className="mt-1 h-2.5 w-2.5 flex-none rounded-full bg-sky" aria-hidden="true" />
              <div>
                <p className="text-xs font-warm-display font-semibold text-green-deep">{m.date}</p>
                <p className="mt-1 text-sm text-charcoal/75">{m.title}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
