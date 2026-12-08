import type { Metadata } from "next";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import { Button } from "@/components/Button";
import FinalCta from "@/components/FinalCta";
import ParallaxImage from "@/components/ParallaxImage";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Service Areas",
  description:
    "Driving lessons across Emu Plains, Penrith and the Lower Mountains, NSW.",
};

const areas = [
  {
    id: "emu-plains",
    name: "Emu Plains",
    x: 90,
    y: 210,
    copy: "Home base — 27 Annett Street. Expect lessons to start and often finish close to here, with the quieter residential streets used early on before moving into busier Penrith roads.",
    image: images.gumTreeDirtRoad,
  },
  {
    id: "penrith",
    name: "Penrith",
    x: 230,
    y: 120,
    copy: "The busiest part of the service area — multi-lane roads, roundabouts and the CBD grid make it a solid testing ground once the basics are solid.",
    image: images.treeLinedRoad,
  },
  {
    id: "lower-mountains",
    name: "Lower Mountains",
    x: 330,
    y: 50,
    copy: "Hillier roads and tighter bends for learners ready to build on flat-road confidence, including the kind of elevation changes a licence test can include.",
    image: images.blueMountainsLookout,
  },
];

export default function ServiceAreasPage() {
  return (
    <>
      <section className="bg-navy-deep pt-20 pb-16 md:pt-28">
        <Container>
          <Reveal>
            <h1 className="font-display font-extrabold text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.98] text-paper max-w-2xl">
              We teach where you actually drive.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/65">
              Three areas, one consistent teaching approach. Jump to yours
              below.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mt-14">
            <svg viewBox="0 0 460 260" className="w-full max-w-xl h-auto">
              <path
                d="M90 210 C 150 180, 180 150, 230 120 S 300 70, 330 50"
                fill="none"
                stroke="rgba(250,250,248,0.2)"
                strokeWidth="2"
                strokeDasharray="2 10"
                strokeLinecap="round"
              />
              {areas.map((a, i) => (
                <g key={a.id}>
                  <circle
                    cx={a.x}
                    cy={a.y}
                    r={i === 0 ? 10 : 6}
                    fill={i === 0 ? "#c6ff3d" : "#fafaf8"}
                  />
                  {i === 0 ? (
                    <circle
                      cx={a.x}
                      cy={a.y}
                      r={17}
                      fill="none"
                      stroke="#c6ff3d"
                      strokeWidth="1.5"
                      opacity={0.5}
                    />
                  ) : null}
                  <a href={`#${a.id}`}>
                    <text
                      x={a.x}
                      y={a.y - 18}
                      textAnchor="middle"
                      fontSize="15"
                      fontWeight={700}
                      className="font-display"
                      fill="#fafaf8"
                    >
                      {a.name}
                    </text>
                  </a>
                </g>
              ))}
            </svg>
          </Reveal>
        </Container>
      </section>

      {areas.map((a, i) => (
        <section
          key={a.id}
          id={a.id}
          className={i % 2 === 0 ? "bg-paper" : "bg-navy-deep"}
        >
          <Container className="py-20">
            <div
              className={`grid gap-10 lg:grid-cols-2 lg:items-center ${
                i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
              }`}
            >
              <Reveal>
                <h2
                  className={`font-display font-bold text-3xl md:text-4xl ${i % 2 === 0 ? "text-navy" : "text-paper"}`}
                >
                  {a.name}
                </h2>
                <p
                  className={`mt-5 text-base leading-relaxed ${i % 2 === 0 ? "text-navy/65" : "text-paper/65"}`}
                >
                  {a.copy}
                </p>
                <div className="mt-7">
                  <Button href="/book-a-lesson" variant={i % 2 === 0 ? "ghost-dark" : "primary"}>
                    Book a lesson in {a.name}
                  </Button>
                </div>
              </Reveal>
              <Reveal delay={0.08} className="h-64 md:h-80 rounded-3xl overflow-hidden">
                <ParallaxImage
                  src={a.image.src}
                  alt={a.image.alt}
                  className="h-full w-full"
                  strength={30}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </Reveal>
            </div>
          </Container>
        </section>
      ))}

      <FinalCta />
    </>
  );
}
