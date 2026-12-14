import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  text,
  align = "center",
  dark = false,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "center" | "left";
  dark?: boolean;
}) {
  return (
    <Reveal
      className={`min-w-0 max-w-4xl ${align === "center" ? "mx-auto text-center" : "text-left"}`}
    >
      {eyebrow && <p className={dark ? "eyebrow text-brand" : "eyebrow"}>{eyebrow}</p>}
      <h2
        className={`site-section-title mt-2 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {text && (
        <p
          className={`mt-3 max-w-[72ch] text-base leading-relaxed ${align === "center" ? "mx-auto" : ""} ${
            dark ? "text-white/65" : "text-ink-soft"
          }`}
        >
          {text}
        </p>
      )}
    </Reveal>
  );
}
