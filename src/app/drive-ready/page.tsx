import type { Metadata } from "next";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import ScenarioExperience from "@/components/drive-ready/ScenarioExperienceLoader";
import ConfidenceQuiz from "@/components/drive-ready/ConfidenceQuiz";
import ProgressDashboard from "@/components/drive-ready/ProgressDashboard";
import FinalCta from "@/components/FinalCta";

export const metadata: Metadata = {
  title: "Drive Ready",
  description:
    "Step through real driving scenarios, take a confidence check, and get a personalised lesson pathway before you book.",
};

export default function DriveReadyPage() {
  return (
    <>
      <section className="bg-navy-deep pt-20 pb-10">
        <Container>
          <Reveal>
            <h1 className="font-display font-extrabold text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.98] text-paper max-w-3xl">
              Find out what you need{" "}
              <span className="text-lime">before you book.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-paper/65">
              Scroll through five real driving scenarios, take a two-minute
              confidence check, and preview what tracking your own progress
              looks like &mdash; all before you ever speak to an instructor.
            </p>
          </Reveal>
        </Container>
      </section>

      <ScenarioExperience />

      <section className="bg-navy-deep py-24">
        <Container>
          <Reveal className="mb-12 max-w-2xl">
            <h2 className="font-display font-bold text-4xl md:text-5xl text-paper">
              Your driving confidence check.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-paper/65">
              Five honest questions. No wrong answers &mdash; just a clearer
              idea of where to start.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ConfidenceQuiz />
          </Reveal>
        </Container>
      </section>

      <section className="bg-navy-deep pb-24">
        <Container>
          <Reveal className="mb-12 max-w-2xl">
            <h2 className="font-display font-bold text-4xl md:text-5xl text-paper">
              My Driving Progress.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-paper/65">
              Once you&rsquo;re booked in, this is where you&rsquo;ll track
              real lessons. Here&rsquo;s a preview with sample data.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <ProgressDashboard />
          </Reveal>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
