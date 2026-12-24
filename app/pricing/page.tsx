"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Check, ArrowRight, CircleDollarSign, Clock, Infinity, Layers } from "lucide-react";

const valueIcons = [CircleDollarSign, Clock, Infinity, Layers];
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import FAQ from "@/components/FAQ";
import { pricingTiers as defaultTiers, site, standardProjectAnswer } from "@/lib/data";
import { getStoredPricing, PricingTile } from "@/lib/dashboard-store";


export default function PricingPage() {
  const [tiers, setTiers] = useState<PricingTile[]>([]);
  useEffect(() => {
    const updatePricing = () => setTiers(getStoredPricing());
    updatePricing();
    window.addEventListener("setles_db_update", updatePricing);
    return () => window.removeEventListener("setles_db_update", updatePricing);
  }, []);

  const valueProps = [
    { title: "Clear package scope", text: "Compare final image counts and included services." },
    { title: "Plan your launch", text: "Confirm your delivery schedule before production." },
    { title: "Your creative direction", text: "Choose references, model styling, and settings." },
    { title: "Room to grow", text: "Start with a collection or request a custom brief." },
  ];
  const faqs = [
  {
    "q": "How much do AI fashion and product photography services cost?",
    "a": "Our packages start at $249 for 5 products and 20 premium images. Growth is $599 for 12 products and 50 images, while Premium is $1,499 for 25 products and 125 images. Each package lists its included creative services and campaign bonuses. Custom scopes can be quoted from your brief."
  },
  {
    "q": "Are package quantities based on products or final images?",
    "a": "Each package has a defined product count and final image quantity: Starter includes 5 products and 20 images, Growth includes 12 products and 50 images, and Premium includes 25 products and 125 images. We confirm the image allocation for your products in writing before production begins. Bonus campaign images are additional to the listed package image count."
  },
  {
    "q": "Which photography package should I choose?",
    "a": "Choose Starter for a smaller product launch, Growth for a coordinated studio, model and lifestyle collection, or Premium for a larger studio and outdoor campaign with more images and promotional videos. Contact us if you need a different mix."
  },
  {
    "q": "Can US brands order AI fashion and product photography remotely?",
    "a": "Yes. SetlesStudio works remotely with brands across the United States and worldwide. You can share product photos, brand references and your creative brief online, then confirm the quote and project scope with our team."
  },
  {
    "q": "What should I send to receive a photography quote?",
    "a": "Send clear product photos, the number of products, your required final image count, preferred model or background references, important product details and your target launch date."
  },
  {
    "q": "Can I request a custom photography package?",
    "a": "Yes. If you need a different mix of product images, model visuals, campaign scenes, footwear, handbags or video, share your requirements and we will review a custom project scope."
  },
  {
    "q": "How are revisions and delivery dates agreed?",
    "a": standardProjectAnswer
  }
];

  const currentTiers = tiers.length > 0 ? tiers : defaultTiers;

  return (
    <>
      <section className="relative bg-[#f7f7f7] pt-20" aria-labelledby="pricing-heading">
        <Image src="/images/ai-photography-pricing-banner.webp" alt="AI fashion model wearing a burgundy top, white pleated skirt, and matching burgundy accessories" width={2752} height={1536} priority sizes="100vw" quality={92} className="block h-auto w-full" />
        <div className="container-site pb-8 pt-5 lg:absolute lg:inset-x-0 lg:top-1/2 lg:-translate-y-1/2 lg:py-0">
          <div className="max-w-2xl rounded-[28px] border border-white/80 bg-white/90 p-6 text-left shadow-[0_22px_70px_-32px_rgba(28,24,20,0.32)] backdrop-blur-md sm:p-8 lg:max-w-[58%] lg:p-10">
            <p className="eyebrow">AI photography packages</p>
            <h1 id="pricing-heading" className="mt-3 font-display text-[clamp(2.15rem,3.2vw,2.9rem)] font-bold leading-[1.04] tracking-tight text-ink">
              <span className="block">AI Fashion &amp; Product Photography</span>
              <span className="mt-1 block text-brand">Pricing &amp; Packages</span>
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-soft sm:text-lg">
              <span className="block">Photography packages for clothing, beauty and ecommerce brands.</span>
              <span className="block">Choose your image quantity and creative direction, or request a custom quote.</span>
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href="#packages" className="btn-primary">Compare Packages</a>
              <Link href="/contact" className="inline-flex items-center justify-center rounded-full border border-ink/20 bg-white px-7 py-3 font-semibold">Help Me Choose</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Value strip */}
      <section className="border-y border-ink/5 bg-[#fbf8f4] py-7 sm:py-10">
        <div className="container-site">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {valueProps.map((v, i) => {
              const Icon = valueIcons[i % valueIcons.length];
              return (
                <div key={v.title} className="group flex items-center gap-4 rounded-2xl border border-ink/8 bg-white px-4 py-5 shadow-[0_10px_30px_-26px_rgba(28,24,20,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/25 hover:shadow-[0_18px_35px_-25px_rgba(28,24,20,0.28)] sm:px-5">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-brand/10 bg-brand/[0.07] transition-colors group-hover:bg-brand/15">
                    <Icon size={25} strokeWidth={1.7} className="text-brand" />
                  </span>
                  <div>
                    <p className="font-semibold text-sm text-ink">{v.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-soft">{v.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Work Speaks */}
      <section className="container-site mt-12 sm:mt-16">
        <Reveal>
          <div className="overflow-hidden rounded-[32px] border border-ink/5 bg-[linear-gradient(135deg,#f7f1e9_0%,#fbf9f6_58%,#f2e9df_100%)] px-6 py-8 shadow-[0_24px_70px_-52px_rgba(28,24,20,0.35)] sm:px-10 sm:py-11 lg:flex lg:items-center lg:gap-12 lg:px-12">
            {/* Text */}
            <div className="shrink-0 lg:max-w-md">
              <p className="eyebrow">Our Work Speaks</p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl">
                One collection. More ways to show it.
              </h2>
              <p className="mt-4 text-ink-soft">
                See how a coordinated outfit can work across different poses and
                lifestyle settings. Explore our portfolio to find a direction for your own collection.
              </p>
              <Link
                href="/portfolio"
                className="mt-6 inline-flex items-center gap-2 font-semibold text-ink transition-colors hover:underline hover:decoration-brand"
              >
                View Portfolio <ArrowRight size={18} />
              </Link>
            </div>

            <div className="mt-8 grid min-w-0 grid-cols-3 items-start gap-3 lg:mt-0 lg:flex-1">
              {[
                { src: "burgundy-outfit-flower-shop", alt: "Model in a burgundy top and white pleated skirt outside a flower shop", label: "Lifestyle setting" },
                { src: "burgundy-outfit-doorway", alt: "Model wearing a burgundy top and white skirt beside a green doorway", label: "Front view" },
                { src: "burgundy-handbag-fashion-model", alt: "Model carrying a burgundy shoulder bag with a matching top and heels", label: "Styled accessories" },
              ].map((item) => (
                <figure key={item.src}>
                  <Image src={`/images/${item.src}.webp`} alt={item.alt} width={1000} height={1339} sizes="(min-width: 768px) 33vw, 100vw" quality={92} className="h-auto w-full rounded-2xl" />
                  <figcaption className="mt-3 text-center text-xs text-ink-soft">{item.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* Packages */}
      <section id="packages" className="scroll-mt-24 border-y border-ink/5 bg-[linear-gradient(180deg,#f8f4ef_0%,#fdfcfb_48%,#f8f4ef_100%)] py-16 sm:py-24">
        <div className="container-site">
          <SectionHeading
            eyebrow="Transparent project packages"
            title="A clear plan for your next collection"
            text="Choose the image volume and creative direction that match your launch. Every package shows its included deliverables before you book."
          />
          <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-3 lg:gap-5">
            {currentTiers.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.08} className="h-full">
                <div
                  className={`relative flex h-full flex-col rounded-[30px] border p-7 shadow-[0_22px_60px_-38px_rgba(28,24,20,0.3)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_70px_-38px_rgba(28,24,20,0.34)] sm:p-8 ${
                    t.featured
                      ? "border-brand/80 bg-[linear-gradient(155deg,#292623_0%,#171615_100%)] text-white shadow-[0_28px_80px_-34px_rgba(242,106,27,0.38)] ring-1 ring-brand/20 lg:-mt-3 lg:mb-3"
                      : "border-ink/10 bg-white text-ink"
                  }`}
                >
                  <span className={`absolute inset-x-0 top-0 h-1.5 ${t.featured ? "bg-brand" : "bg-ink/10"}`} />
                  <div className="flex min-h-7 items-center justify-between gap-3">
                    <p className={`text-[11px] font-bold uppercase tracking-[0.18em] ${t.featured ? "text-brand" : "text-ink-soft"}`}>
                      {t.name} package
                    </p>
                    {t.badge && (
                      <span className="rounded-full bg-brand px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-ink">
                        {t.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-semibold leading-tight sm:text-[1.7rem]">
                    {t.name === "Starter" ? "Brand Launch" : t.name === "Growth" ? "Brand Builder" : t.name === "Premium" ? "Complete Brand Campaign" : ""}
                  </h3>
                  <p className={`mt-3 min-h-[3.5rem] text-sm leading-6 ${t.featured ? "text-white/65" : "text-ink-soft"}`}>
                    {t.description}
                  </p>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="font-display text-5xl font-semibold tracking-tight">{t.price}</span>
                    <span className={`text-sm ${t.featured ? "text-white/60" : "text-ink-soft"}`}>{t.unit}</span>
                  </div>

                  <div className={`mt-5 rounded-2xl border px-4 py-4 ${t.featured ? "border-white/10 bg-white/[0.06]" : "border-brand/15 bg-brand/[0.06]"}`}>
                    <p className={`text-[10px] font-bold uppercase tracking-[0.16em] ${t.featured ? "text-brand" : "text-ink-soft"}`}>Package volume</p>
                    <p className="mt-1.5 text-sm font-semibold">{t.features[0]}</p>
                  </div>

                  <ul className="mt-6 flex-1 space-y-3">
                    {t.features.slice(1).map((f) => (
                      <li
                        key={f}
                        className={`flex items-start gap-3 text-sm leading-6 ${
                          f.startsWith("BONUS:")
                            ? t.featured ? "font-semibold text-brand" : "font-semibold text-ink"
                            : t.featured ? "text-white/80" : "text-ink-soft"
                        }`}
                      >
                        <span
                          className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                            t.featured ? "bg-brand text-ink" : "bg-brand/10 text-brand"
                          }`}
                        >
                          <Check size={12} strokeWidth={3} />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={t.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${t.featured ? "btn-primary" : "btn-dark"} mt-8 w-full justify-center py-4 text-center text-xs font-bold uppercase tracking-[0.12em]`}
                  >
                    {t.name === "Starter" ? "Start My Collection" : t.name === "Growth" ? "Plan My Content" : t.name === "Premium" ? "Discuss My Campaign" : t.cta}
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-7 text-center text-xs leading-relaxed text-ink-soft">
            Need a different product count or deliverable mix? Request a custom quote below.
          </p>
        </div>
      </section>

      <section className="container-site pb-12 pt-4 sm:pb-16" aria-labelledby="package-scope-heading">
        <div className="grid items-center gap-6 rounded-[30px] border border-ink/8 bg-[linear-gradient(135deg,#fff_0%,#fcfaf7_100%)] p-6 shadow-[0_22px_60px_-42px_rgba(28,24,20,0.3)] sm:p-9 lg:grid-cols-[0.8fr_1.6fr] lg:gap-10 lg:p-10">
          <div>
            <p className="eyebrow text-brand">Clear scope before production</p>
            <h2 id="package-scope-heading" className="mt-3 font-display text-2xl font-semibold leading-tight sm:text-3xl">What your package includes</h2>
          </div>
          <div className="rounded-2xl bg-cream p-5 sm:p-7">
            <h3 className="font-semibold text-ink">Your deliverables</h3>
            <p className="mt-2 text-sm leading-7 text-ink-soft">
              Each package includes the product quantity and final image count shown on its card. Bonus campaign images and promotional videos are additional deliverables, not part of the listed core image count. Before payment, your written quote will confirm the product list, image allocation, formats, revision allowance, video scope and delivery schedule.
            </p>
          </div>
        </div>
      </section>

      {/* Custom quote */}
      <section className="container-site pb-20 sm:pb-24">
        <Reveal>
          <div className="overflow-hidden rounded-[32px] border border-white/10 bg-[radial-gradient(ellipse_at_top_right,rgba(242,106,27,0.22),transparent_42%),#211f1d] p-7 text-white sm:p-10 lg:p-12">
            <div className="max-w-3xl">
              <p className="eyebrow text-brand">Need something custom?</p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
                Build a package around your collection
              </h2>
              <p className="mt-4 max-w-2xl leading-7 text-white/70">
                Need a different image count or a mix of services? Send your product list, visual references and launch date. We will help you define the deliverables before you book.
              </p>
              <a
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi, I'm interested in a custom AI fashion photography package for my brand. Can we discuss my requirements?")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-6 inline-flex"
              >
                Request Custom Quote
              </a>
            </div>

            <div className="mt-8 border-t border-white/15 pt-6">
              <p className="text-sm font-semibold text-white">Explore our services</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link href="/services/realistic-ai-studio-photography" className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white/90 transition-colors hover:border-brand hover:bg-brand hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-ink">AI fashion photography</Link>
                <Link href="/services/lifestyle-realistic-ai-photography" className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white/90 transition-colors hover:border-brand hover:bg-brand hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-ink">AI lifestyle photography</Link>
                <Link href="/services/ai-beauty-skincare-photography" className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white/90 transition-colors hover:border-brand hover:bg-brand hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-ink">AI beauty product photography</Link>
                <Link href="/services/luxury-fashion-ai-campaign" className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white/90 transition-colors hover:border-brand hover:bg-brand hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-ink">AI fashion campaign photography</Link>
                <Link href="/services/realistic-ai-video-ads-ugc" className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white/90 transition-colors hover:border-brand hover:bg-brand hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-ink">AI video ads</Link>
                <Link href="/services/footwear-realistic-ai-photography" className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white/90 transition-colors hover:border-brand hover:bg-brand hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-ink">AI footwear photography</Link>
                <Link href="/services/bags-accessories-realistic-ai-photography" className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white/90 transition-colors hover:border-brand hover:bg-brand hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-ink">AI handbag photography</Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 rounded-[32px] border-y border-ink/5 bg-[linear-gradient(180deg,#f7f1e9_0%,#fbf8f4_100%)] py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading eyebrow="FAQ" title="AI Fashion and Product Photography Pricing FAQs" />
          <div className="mt-12">
            <FAQ faqs={faqs}/>
          </div>
        </div>
      </section>

      <section className="container-site py-16 sm:py-20">
        <div className="relative overflow-hidden rounded-[32px] border border-brand/15 bg-[radial-gradient(ellipse_at_top_right,rgba(242,106,27,0.16),transparent_42%),linear-gradient(135deg,#f7f1e9_0%,#fff_58%,#f8f3ed_100%)] px-6 py-10 text-center shadow-[0_24px_70px_-54px_rgba(28,24,20,0.35)] sm:px-12 sm:py-14">
          <p className="eyebrow text-brand">Let’s create something considered</p>
          <h2 className="mx-auto mt-3 max-w-3xl font-display text-3xl font-semibold leading-tight sm:text-4xl">Your next collection starts with a clear brief</h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-ink-soft">Tell us what you sell, how many images you need, and the look you want. We will help you choose a package with a scope you can review before starting.</p>
          <Link href="/contact" className="btn-primary mt-7">Let’s Plan Your Images <ArrowRight size={16} className="ml-2" /></Link>
          <p className="mt-6 text-sm text-ink-soft">Review our <Link href="/terms" className="font-semibold text-ink underline underline-offset-4">terms</Link> and <Link href="/terms#refund" className="font-semibold text-ink underline underline-offset-4">refund policy</Link> before booking.</p>
        </div>
      </section>
    </>
  );
}
