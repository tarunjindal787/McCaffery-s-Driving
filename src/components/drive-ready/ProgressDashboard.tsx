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
  mastered: "bg-lime",
  "in-progress": "bg-lime/40",
  "not-started": "bg-paper/15",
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
    <div className="rounded-3xl border border-line-on-dark bg-navy-raised p-8 md:p-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-display font-bold text-xl text-paper">
          Sam&rsquo;s learning progress
        </p>
        <span className="rounded-full border border-lime/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-lime">
          Demo data
        </span>
      </div>
      <p className="mt-2 max-w-md text-sm text-paper/55">
        A preview of what your own dashboard looks like once you&rsquo;re
        booked in — this sample belongs to a fictional learner, not a real
        student.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="font-display font-semibold text-sm uppercase tracking-wide text-metal mb-4">
            Lessons completed
          </p>
          <p className="font-display font-extrabold text-4xl text-paper">
            {lessonsCompleted}
            <span className="text-paper/40 text-2xl"> / {lessonsTotal}</span>
          </p>
          <div className="mt-4 h-2 w-full max-w-xs overflow-hidden rounded-full bg-paper/10">
            <div
              className="h-full rounded-full bg-lime"
              style={{ width: `${pct}%` }}
            />
          </div>

          <p className="font-display font-semibold text-sm uppercase tracking-wide text-metal mt-10 mb-4">
            Next learning goal
          </p>
          <p className="text-base text-paper/80 max-w-xs">
            Confident highway merging ahead of the practical test booking.
          </p>
        </div>

        <div>
          <p className="font-display font-semibold text-sm uppercase tracking-wide text-metal mb-4">
            Skills developed
          </p>
          <ul className="space-y-3">
            {skills.map((s) => (
              <li
                key={s.name}
                className="flex items-center justify-between gap-4 border-b border-line-on-dark pb-3 last:border-0"
              >
                <span className="text-sm text-paper/85">{s.name}</span>
                <span className="flex items-center gap-2 text-xs text-paper/50">
                  <span className={`h-2 w-2 rounded-full ${statusStyle[s.status]}`} />
                  {statusLabel[s.status]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-10 border-t border-line-on-dark pt-8">
        <p className="font-display font-semibold text-sm uppercase tracking-wide text-metal mb-5">
          Milestones
        </p>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {milestones.map((m) => (
            <li key={m.date}>
              <p className="text-xs font-semibold text-lime-deep">{m.date}</p>
              <p className="mt-1 text-sm text-paper/75">{m.title}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
