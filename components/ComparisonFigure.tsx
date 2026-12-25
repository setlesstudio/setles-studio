import type { ReactNode } from "react";

export default function ComparisonFigure({ children, caption, captionClassName = "", className = "" }: { children: ReactNode; caption: string; captionClassName?: string; className?: string }) {
  return (
    <figure className={`flex min-w-0 flex-col gap-2 ${className}`}>
      {children}
      <figcaption className={`text-center text-base leading-relaxed text-ink-soft sm:text-lg ${captionClassName}`}>{caption}</figcaption>
    </figure>
  );
}
