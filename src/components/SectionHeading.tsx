type Tone = "dark" | "light";

export default function SectionHeading({
  title,
  description,
  tone = "dark",
  align = "left",
}: {
  title: string;
  description?: string;
  tone?: Tone;
  align?: "left" | "center";
}) {
  const muted = tone === "dark" ? "text-metal" : "text-navy/60";
  const heading = tone === "dark" ? "text-paper" : "text-navy";

  return (
    <div className={align === "center" ? "text-center mx-auto max-w-2xl" : ""}>
      <h2
        className={`font-display font-bold text-4xl md:text-5xl lg:text-6xl leading-[1.02] ${heading}`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`mt-5 text-lg leading-relaxed max-w-xl ${muted}`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
