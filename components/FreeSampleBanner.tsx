import { BadgeCheck } from "lucide-react";
import { site } from "@/lib/data";

const waText = "Hi, I'd like to request 2–3 free sample images for one product. I can share product photos and a short creative brief.";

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
        <p className="eyebrow mt-7">Free sample available</p>
        <h2 className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
          See our quality before you invest
        </h2>
        <p className="mx-auto mt-4 max-w-5xl text-ink-soft">
          Share clear product photos and a short creative brief to request 2–3 free sample images for one selected product. Review our styling, natural model imagery and attention to product details before deciding on a larger project.
        </p>
        <div className="mt-5">
          <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn-primary">
            Request Free Sample
          </a>
          <p className="mt-2 text-xs text-ink-soft">No payment required to request a sample</p>
        </div>
      </div>
    </section>
  );
}
