import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/Button";

export default function ServiceAreaTeaser() {
  return (
    <section className="relative overflow-hidden bg-graphite">
      <Container className="grid gap-14 py-24 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <h2 className="font-display font-bold text-4xl md:text-5xl leading-[1.02] text-paper">
            We teach where
            <br />
            you actually drive.
          </h2>
          <p className="mt-6 max-w-sm text-lg leading-relaxed text-paper/65">
            Emu Plains, Penrith and the Lower Mountains &mdash; the roads,
            roundabouts and hills your test (and your daily drive) will
            actually use.
          </p>
          <div className="mt-8">
            <Button href="/service-areas" variant="secondary">
              See service areas
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <svg viewBox="0 0 400 260" className="w-full h-auto">
            <path
              d="M70 190 C 120 140, 150 120, 200 110 S 290 70, 330 60"
              fill="none"
              stroke="rgba(250,250,248,0.25)"
              strokeWidth="2"
              strokeDasharray="2 10"
              strokeLinecap="round"
            />
            <path
              d="M70 190 C 110 190, 140 150, 200 110"
              fill="none"
              stroke="rgba(250,250,248,0.25)"
              strokeWidth="2"
              strokeDasharray="2 10"
              strokeLinecap="round"
            />
            {[
              { x: 70, y: 190, label: "Emu Plains", primary: true },
              { x: 200, y: 110, label: "Penrith" },
              { x: 330, y: 60, label: "Lower Mountains" },
            ].map((n) => (
              <g key={n.label}>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={n.primary ? 9 : 6}
                  fill={n.primary ? "#c6ff3d" : "#fafaf8"}
                />
                {n.primary ? (
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={16}
                    fill="none"
                    stroke="#c6ff3d"
                    strokeWidth="1.5"
                    opacity={0.5}
                  />
                ) : null}
                <text
                  x={n.x}
                  y={n.y - 18}
                  textAnchor="middle"
                  className="font-display"
                  fontSize="13"
                  fontWeight={600}
                  fill="#fafaf8"
                >
                  {n.label}
                </text>
              </g>
            ))}
          </svg>
        </Reveal>
      </Container>
    </section>
  );
}
