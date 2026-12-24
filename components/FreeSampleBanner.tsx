import { BadgeCheck } from "lucide-react";
import { site } from "@/lib/data";

const waText = "Hi, I'd like to discuss a paid sample for my product. Please share the sample fee and how it can be credited toward a full project.";

export default function FreeSampleBanner() {
  const waHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(waText)}`;

  return (
    <section className="container-site pb-24">
      <div className="relative overflow-hidden rounded-4xl bg-cream px-8 py-12 text-center sm:px-16">
        <div className="relative mx-auto w-fit">
          <span className="pointer-events-none absolute -inset-3 rounded-3xl border border-dashed border-brand/35" />
          <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-brand text-white">
            <BadgeCheck size={30} />
          </span>
        </div>
        <p className="eyebrow mt-7">Paid sample available</p>
        <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
          Review the quality before a full project
        </h2>
        <p className="mx-auto mt-4 max-w-5xl text-ink-soft">
          Start with a paid sample image for one selected product. We will confirm the sample fee and scope before production. If you proceed with a full package, the sample fee can be credited toward your project total.
        </p>
        <div className="mt-5">
          <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Discuss a Paid Sample
          </a>
          <p className="mt-2 text-xs text-ink-soft">Sample fee confirmed before work begins · Credited toward an approved full project</p>
        </div>
      </div>
    </section>
  );
}
