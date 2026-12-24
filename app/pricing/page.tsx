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
  },
  {
    "q": "Can I review a paid sample before booking a full package?",
    "a": "Yes. You can begin with a paid sample to review the visual direction and product accuracy. If you proceed with the full project, the sample payment is deducted from your project total."
  }
];

  const currentTiers = tiers.length > 0 ? tiers : defaultTiers;

  return (
    <>
      <section className="relative bg-[#f7f7f7] pt-20" aria-labelledby="pricing-heading">
        <Image src="/images/ai-photography-pricing-banner.webp" alt="AI fashion model wearing a burgundy top, white pleated skirt, and matching burgundy accessories" width={2752} height={1536} priority sizes="100vw" quality={92} className="block h-auto w-full" />
        <div className="container-site pb-8 pt-5 lg:absolute lg:inset-x-0 lg:top-1/2 lg:-translate-y-1/2 lg:py-0">
          <div className="max-w-2xl text-left lg:max-w-[62%] lg:pl-2">
            <p className="eyebrow">AI photography packages</p>
            <h1 id="pricing-heading" className="mt-3 font-display text-[clamp(2.15rem,3.2vw,2.65rem)] font-bold leading-[1.04] tracking-tight text-brand">
              <span className="block">AI Fashion &amp; Product Photography</span>
              <span className="mt-1 block">Pricing &amp; Packages</span>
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
      <section className="bg-white mt-6">
        <div className="container-site">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-brand">
            {valueProps.map((v, i) => {
              const Icon = valueIcons[i % valueIcons.length];
              return (
                <div key={v.title} className="flex items-center gap-4 px-6 py-8">
                  <Icon size={40} strokeWidth={1.5} className="shrink-0 text-brand" />
                  <div>
                    <p className="font-bold text-sm">{v.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-ink-soft">{v.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Work Speaks */}
      <section className="container-site mt-10">
        <Reveal>
          <div className="overflow-hidden rounded-4xl bg-cream px-8 py-10 sm:px-12 sm:py-12 lg:flex lg:items-center lg:gap-12">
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

      {/* Tiers */}
      <section id="packages" className="container-site scroll-mt-24 py-8">
        <SectionHeading
          eyebrow="Choose your package"
          title="Choose the content your next launch needs"
        />
        <p className="mx-auto mt-4 max-w-2xl text-center text-ink-soft">Compare final image counts and creative options. Choose a focused studio package, add lifestyle content, or plan a complete campaign.</p>
        <div className="mt-8 grid items-stretch gap-5 lg:grid-cols-3">
          {currentTiers.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08} className="h-full">
              <div
                className={`relative flex h-full flex-col rounded-4xl p-6 ${
                  t.featured
                    ? "bg-ink text-white shadow-2xl shadow-ink/25 lg:-mt-2 lg:pb-8"
                    : "card"
                }`}
              >
                {t.badge && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-brand px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-ink">
                    {t.badge === "Most Popular" ? "Most Popular" : t.badge}
                  </span>
                )}
                <h3 className={`font-display leading-tight ${t.featured ? "text-brand" : "text-ink"}`}>
                  <span className="block text-xs font-bold uppercase tracking-[0.16em] opacity-70">{t.name}</span>
                  <span className="mt-1 block text-lg font-semibold sm:text-xl">
                    {t.name === "Starter" ? "Brand Launch" : t.name === "Growth" ? "Brand Builder" : t.name === "Premium" ? "Complete Brand Campaign" : ""}
                  </span>
                </h3>
                <p
                  className={`mt-1 text-sm ${
                    t.featured ? "text-white/60" : "text-ink-soft"
                  }`}
                >
                  {t.description}
                </p>
                <p className="mt-4">
                  <span className="font-display text-4xl font-semibold tracking-tight">
                    {t.price}
                  </span>
                  <span
                    className={`ml-1 text-sm ${
                      t.featured ? "text-white/60" : "text-ink-soft"
                    }`}
                  >
                    {t.unit}
                  </span>
                </p>
                <ul className="mt-5 flex-1 space-y-2.5">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <span
                        className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                          t.featured
                            ? "bg-brand text-white"
                            : "bg-brand-soft text-ink"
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
                  className={`${t.featured ? "btn-primary" : "btn-dark"} mt-6 w-full text-center py-3.5 rounded-full text-xs font-bold uppercase tracking-wider`}
                >
                  {t.name === "Starter" ? "Start My Collection" : t.name === "Growth" ? "Plan My Content" : t.name === "Premium" ? "Discuss My Campaign" : t.cta}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-site pb-10" aria-labelledby="package-scope-heading">
        <div className="mx-auto max-w-5xl rounded-3xl border border-brand/15 bg-white px-6 py-8 text-center shadow-[0_12px_36px_rgba(25,35,55,0.05)] sm:px-10 sm:py-10">
          <h2 id="package-scope-heading" className="font-display text-2xl font-semibold tracking-tight text-brand sm:text-[1.75rem]">What your package includes</h2>
          <div aria-hidden="true" className="mx-auto mt-4 h-1 w-12 rounded-full bg-brand/70" />
          <p className="mx-auto mt-5 max-w-4xl text-center text-sm leading-7 text-ink-soft sm:text-base">
            Each package clearly defines the product quantity and final image count included in your selected plan. Starter includes 5 products and 20 premium images, Growth includes 12 products and 50 premium images, and Premium includes 25 products and 125 premium images. Additional campaign images and promotional videos are provided as package bonuses. Before payment, we confirm all deliverables, formats, revisions and timelines in writing. You can also request a paid sample, with its fee deducted from your full project total if you proceed.
          </p>
        </div>
      </section>

      {/* Custom quote */}
      <section className="container-site pb-24">
        <Reveal>
          <div className="overflow-hidden rounded-4xl bg-cream">
            <div className="p-10 sm:p-14">
              <p className="eyebrow">Need something custom?</p>
              <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
                Build a package around your collection
              </h2>
              <p className="mt-4 max-w-lg text-ink-soft">
                Need a different image count or a mix of services? Send your product list,
                visual references, and launch date. We will help you define the deliverables before you book.
              </p>
              <a
                href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi, I'm interested in a custom AI fashion photography package for my brand. Can we discuss my requirements?")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-8"
              >
                Request Custom Quote
              </a>
            </div>
            <div className="px-6 pb-10 sm:px-14 sm:pb-14">
              <nav aria-label="Photography services" className="mx-auto grid max-w-6xl grid-cols-2 gap-2 sm:grid-cols-4">
                {[
                  { href: "/services/realistic-ai-studio-photography", label: "AI fashion photography" },
                  { href: "/services/lifestyle-realistic-ai-photography", label: "AI lifestyle photography" },
                  { href: "/services/ai-beauty-skincare-photography", label: "AI beauty product photography" },
                  { href: "/services/luxury-fashion-ai-campaign", label: "AI fashion campaign photography" },
                  { href: "/services/realistic-ai-video-ads-ugc", label: "AI video ads" },
                  { href: "/services/footwear-realistic-ai-photography", label: "AI footwear photography" },
                  { href: "/services/bags-accessories-realistic-ai-photography", label: "AI handbag photography" },
                ].map((service) => (
                  <Link key={service.href} href={service.href} className="group flex min-h-[50px] w-full items-center justify-between rounded-2xl border border-white/80 bg-white/30 px-3 py-3 text-left text-xs font-semibold sm:px-4 sm:text-sm text-ink shadow-[0_5px_22px_rgba(25,35,55,0.07)] backdrop-blur-2xl transition-all duration-300 supports-[backdrop-filter]:bg-white/20 hover:-translate-y-0.5 hover:border-white hover:bg-white/55 hover:text-brand hover:shadow-[0_10px_30px_rgba(25,35,55,0.12)]">
                    <span>{service.label}</span>
                    <span aria-hidden="true" className="ml-4 text-lg font-light text-brand/70 transition-transform duration-300 group-hover:translate-x-1">↗</span>
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 bg-cream py-14 rounded-3xl">
        <div className="container-site">
          <SectionHeading eyebrow="FAQ" title="AI Fashion and Product Photography Pricing FAQs" />
          <div className="mt-12">
            <FAQ faqs={faqs}/>
          </div>
        </div>
      </section>

      <section className="container-site py-16 text-center">
        <h2 className="font-display text-3xl font-semibold sm:text-4xl">Your next collection starts with a clear brief</h2>
        <p className="mx-auto mt-4 max-w-2xl text-ink-soft">Tell us what you sell, how many images you need, and the look you want. We will help you choose a package with a scope you can review before starting.</p>
        <Link href="/contact" className="btn-primary mt-7">Let’s Plan Your Images</Link>
        <p className="mt-5 text-sm text-ink-soft">Review our <Link href="/terms" className="underline">terms</Link> and <Link href="/terms#refund" className="underline">refund policy</Link> before booking.</p>
      </section>
    </>
  );
}
