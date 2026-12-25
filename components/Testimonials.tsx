"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import { testimonials as defaultTestimonials } from "@/lib/data";

type TestimonialTile = { quote: string; name: string; role: string; image: string };


function TestimonialCard({ t }: { t: TestimonialTile }) {
  return (
    <figure className="card flex h-[250px] w-[350px] min-w-0 flex-col p-3 text-left">
      <span className="font-display text-2xl leading-none text-brand">&ldquo;</span>
      <blockquote className="mt-1 flex min-h-0 flex-1 items-center text-[14px] leading-[1.55] text-ink-soft">
        {t.quote}
      </blockquote>
      <figcaption className="mt-2 flex items-center justify-between gap-1.5">
        <div className="flex min-w-0 items-center gap-1">
          {t.image ? (
            <div className="relative h-6 w-6 shrink-0 overflow-hidden rounded-full">
              <Image src={t.image} alt="" unoptimized={!t.image.startsWith("/images/")} width={24} height={24} className="h-6 w-6 object-cover rounded-full" />
            </div>
          ) : (
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-soft font-display font-semibold text-brand text-[10px]">
              {t.name.charAt(0)}
            </span>
          )}
          <div>
            <p className="text-[10px] font-bold leading-tight text-ink">{t.name}</p>
            <p className="text-[9px] leading-tight text-ink-soft/70">{t.role}</p>
          </div>
        </div>
        <div className="flex shrink-0 gap-0.5 text-brand" role="img" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={9} fill="currentColor" strokeWidth={0} aria-hidden="true" />
          ))}
        </div>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const [list, setList] = useState<TestimonialTile[]>(defaultTestimonials);

  useEffect(() => {
    const readTestimonials = () => {
      try {
        const saved = JSON.parse(localStorage.getItem("setles_testimonials") || "null");
        const source = Array.isArray(saved) && saved.length ? saved : defaultTestimonials;
        const normalized = source.map((item: TestimonialTile) => ({
          ...item,
          quote: item.quote
            .replace(/Muhammad and his team/gi, (match, offset, whole) => offset === 0 || /[.!?]\\s*$/.test(whole.slice(0, offset)) ? "The SetlesStudio team" : "the SetlesStudio team")
            .replace(/Muhammad's team/gi, "the SetlesStudio team")
            .replace(/He is patient with revisions/gi, "The team is patient with revisions")
            .replace(/I highly recommend him, and will work with him again/gi, "I highly recommend them, and will work with them again")
            .replace(/He definitely exceeded my expectations\\. I would highly recommend him/gi, "They definitely exceeded my expectations. I would highly recommend them"),
        }));
        const seen = new Set<string>();
        const unique = normalized.filter((item: TestimonialTile) => {
          const key = item.quote.trim().toLowerCase();
          if (!key || seen.has(key)) return false;
          seen.add(key);
          return true;
        });
        setList(unique);
      } catch {
        setList(defaultTestimonials);
      }
    };
    readTestimonials();
    window.addEventListener("setles_db_update", readTestimonials);
    return () => window.removeEventListener("setles_db_update", readTestimonials);
  }, []);

  return (
    <div className="grid auto-rows-fr justify-items-center gap-3 sm:grid-cols-2 xl:grid-cols-3">
      {list.slice(0, 9).map((t, i) => (
        <TestimonialCard key={t.name + "-" + i} t={t} />
      ))}
    </div>
  );
}
