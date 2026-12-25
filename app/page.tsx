import type { Metadata } from "next";
import HomeProjectBrief from "@/components/HomeProjectBrief";
import HomeHeroTitle from "@/components/HomeHeroTitle";
import HomeServices from "@/components/HomeServices";
import HomeValueProps from "@/components/HomeValueProps";
import ComparisonFigure from "@/components/ComparisonFigure";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import TrustedBy from "@/components/TrustedBy";
import Testimonials from "@/components/Testimonials";
import CTABand from "@/components/CTABand";
import FreeSampleBanner from "@/components/FreeSampleBanner";
import HomeFAQs from "@/components/HomeFAQs";
import StructuredData from "@/components/StructuredData";
import { process, site, studioDetails } from "@/lib/data";
const homeMetaTitle = "AI Fashion & Product Photography Services for US Brands | SetlesStudio";
const homeMetaDescription = "Create realistic AI model photos, product images and campaign visuals for US clothing, beauty and ecommerce brands. Explore our packages or request a sample from SetlesStudio.";

export const metadata: Metadata = {
  title: homeMetaTitle,
  description: homeMetaDescription,
  keywords: [
    "AI fashion photography services",
    "AI product photography services",
    "AI fashion photography for clothing brands",
    "AI model photography for apparel brands",
    "ecommerce product photography services",
    "AI beauty product photography",
    "AI fashion campaign photography",
    "AI photography services USA",
  ],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    url: "https://www.setlesstudio.com/",
    siteName: "SetlesStudio",
    title: homeMetaTitle,
    description: homeMetaDescription,
    locale: "en_US",
    images: [{ url: "/images/og-default.jpg", width: 1200, height: 630, alt: "SetlesStudio AI fashion and product photography services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: homeMetaTitle,
    description: homeMetaDescription,
    images: ["/images/og-default.jpg"],
  },
};


const homeComparisonExamples = [
  {
    name: "Navy activewear",
    photos: [
      {
        src: "/images/product-image.png",
        width: 809,
        height: 1833,
        alt: "Original product flat lay showing a navy activewear tank and matching shorts",
        caption: "Real Outfit",
      },
      {
        src: "/images/navy-activewear-outdoors.webp",
        width: 1792,
        height: 2400,
        alt: "AI fashion model wearing a navy activewear tank and matching shorts while carrying a brown tote outdoors",
        caption: "AI Model",
      },
      {
        src: "/images/navy-activewear-reading.webp",
        width: 1792,
        height: 2400,
        alt: "AI fashion model wearing a navy activewear set while reading beside an open garden doorway",
        caption: "AI Model",
      },
      {
        src: "/images/navy-activewear-produce-market.webp",
        width: 900,
        height: 1118,
        alt: "Rear view of an AI fashion model wearing a navy tank and shorts at an outdoor produce market",
        caption: "AI Model",
      },
    ],
  },
  {
    name: "Magenta embroidered outfit",
    photos: [
      {
        src: "/images/magenta-embroidered-dress-product-photo.webp",
        width: 701,
        height: 1180,
        alt: "Original product photograph of a magenta dress with floral embroidery and a gold trimmed dupatta",
        caption: "Real Outfit",
      },
      {
        src: "/images/magenta-embroidered-dress-ai-model.webp",
        width: 881,
        height: 1180,
        alt: "Full length AI fashion model wearing a magenta embroidered dress with a gold trimmed dupatta",
        caption: "AI Model",
      },
      {
        src: "/images/magenta-embroidered-dress-ai-model-walking.webp",
        width: 881,
        height: 1180,
        alt: "AI fashion model walking in a magenta embroidered dress and matching gold trimmed dupatta",
        caption: "AI Model",
      },
      {
        src: "/images/magenta-embroidered-dress-neckline-detail.webp",
        width: 881,
        height: 1180,
        alt: "Close up of an AI fashion model wearing a magenta embroidered dress, showing the neckline and dupatta border",
        caption: "AI Model",
      },
    ],
  },
];

export default function HomePage() {
  return (
    <>
      
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: `${site.url}/`,
        name: site.name,
        publisher: { "@id": `${site.url}/#organization` },
      }} />
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": "https://www.setlesstudio.com/#webpage",
          url: "https://www.setlesstudio.com/",
          name: "AI Fashion & Product Photography Services for US Brands",
          description: homeMetaDescription,
          about: { "@id": "https://www.setlesstudio.com/#organization" },
          isPartOf: { "@id": "https://www.setlesstudio.com/#website" },
          mainEntity: {
            "@type": "Service",
            name: "AI Fashion & Product Photography Services",
            serviceType: "AI fashion and product photography services",
            provider: { "@id": "https://www.setlesstudio.com/#organization" },
            areaServed: [
              { "@type": "Country", name: "United States" },
              { "@type": "Place", name: "Worldwide" },
            ],
            audience: {
              "@type": "BusinessAudience",
              audienceType: "Clothing, fashion, beauty and ecommerce brands",
            },
          },
        }}
      />
      <PageHero
        homeHero
        mobileImageQuality={80}
        preserveImageQuality
        eyebrow="For US & Global Brands"
        title={<HomeHeroTitle />}
        text={<><span className="lg:block">Professional AI fashion and product photography for clothing, beauty and</span>{" "}<span className="lg:block">ecommerce brands across the United States. We create realistic AI model</span>{" "}<span className="lg:block">photography, product images and commercial campaigns for growing brands.</span></>}
        image="/images/navy-activewear-banner.webp"
        imageMobile="/images/navy-activewear-banner-mobile.webp"
        mobileMedia="(max-width: 767px) and (max-aspect-ratio: 25/32)"
        imageAlt="AI fashion model wearing a navy activewear tank and matching shorts in an outdoor commercial lifestyle setting"
        animateReveal
      >
        <div className="w-full"><HomeProjectBrief /></div>
        <Link href="/portfolio" className="btn-ghost-light !px-4 !py-1.5 !text-xs">
          View Portfolio <ArrowRight size={16} />
        </Link>
        <a
          href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi, I'd like to book a consultation about AI fashion photography for my brand.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-ghost-light !px-4 !py-1.5 !text-xs"
        >
          Message us on WhatsApp
        </a>
        <p className="w-full text-xs leading-relaxed text-white/75">
          Delivery from {studioDetails.standardDeliveryDays} business days on eligible projects · {studioDetails.completedProjects} projects completed · {studioDetails.includedRevisions} revision included
        </p>
      </PageHero>

      <section className="container-site py-10">
        <div className="mx-auto max-w-4xl text-center">
          <p className="eyebrow text-brand">Our Work Speaks</p>
          <h2 className="mt-2 font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
            <span className="text-brand">One collection.</span> More ways to show it.
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-base leading-relaxed text-ink-soft sm:text-lg">
            See how a coordinated outfit can work across different poses and lifestyle settings. Explore our portfolio to find a direction for your own collection.
          </p>
          <Link href="/portfolio" className="btn-primary mt-5 inline-flex">
            View Portfolio <ArrowRight size={16} />
          </Link>
        </div>
        <div className="mx-auto mt-7 max-w-[1160px] space-y-9">
          {homeComparisonExamples.map(({ name, photos }) => (
            <div key={name} role="group" aria-label={name} className="grid gap-4 lg:flex">
              {[photos.slice(0, 2), photos.slice(2)].map((pair, pairIndex) => {
                const ratios = pair.map(({ width, height }) => width / height);

                return (
                  <div
                    key={pair[0].src}
                    className="grid min-w-0 gap-4 lg:basis-4"
                    style={{
                      flexGrow: ratios.reduce((total, ratio) => total + ratio, 0),
                      gridTemplateColumns: ratios.map((ratio) => `minmax(0, ${ratio}fr)`).join(" "),
                    }}
                  >
                    {pair.map(({ src, width, height, alt, caption }, index) => {
                      const isBefore = pairIndex === 0 && index === 0;

                      return (
                        <ComparisonFigure key={src} caption={caption} className="h-[340px] w-[300px] shrink-0" captionClassName="whitespace-nowrap !text-xs sm:!text-sm font-medium" >
                          <Reveal delay={(pairIndex * 2 + index) * 0.08} className="flex flex-col items-start gap-2">
                            <span className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider sm:px-3 sm:text-xs ${isBefore ? "bg-cream text-ink" : "bg-brand text-ink"}`}>
                              {isBefore ? "Before" : "After"}
                            </span>
                            <Image
                              src={src}
                              width={width}
                              height={height}
                              alt={alt}
                              sizes={`(min-width: 1280px) 340px, (min-width: 1024px) 30vw, ${Math.ceil(ratios[index] / ratios.reduce((sum, ratio) => sum + ratio, 0) * 100)}vw`}
                              loading="lazy"
                              className="block !h-[290px] !w-full rounded-md bg-white object-contain ring-1 ring-ink/10"
                            />
                          </Reveal>
                        </ComparisonFigure>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </section>

      <FreeSampleBanner />

      <TrustedBy />

      <HomeValueProps />

      <HomeServices />

      <section className="container-site py-14">
        <SectionHeading
          eyebrow="Our process"
          title="Our AI Fashion & Product Photography Process"
        />
        <div className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div
            className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-brand/40 to-transparent lg:block"
            aria-hidden
          />
          {process.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.1} className="relative text-center">
              <span className="relative z-10 mx-auto grid h-12 w-12 place-items-center rounded-full border-2 border-brand bg-white font-display font-bold text-ink">
                {p.step}
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold">
                {p.title}
              </h3>
              <p className="mx-auto mt-2 max-w-[230px] text-sm leading-relaxed text-ink-soft">
                {p.text}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-cream py-14 rounded-3xl">
        <div className="container-site">
          <SectionHeading
            eyebrow="What our clients say"
            title="Client Feedback from Fashion & Ecommerce Projects"
          />
          <div className="mt-12">
            <Testimonials />
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-5 text-sm font-semibold">
            <a href={studioDetails.reviews.upwork} target="_blank" rel="noopener noreferrer" className="underline decoration-brand underline-offset-4">Read more feedback on Upwork</a>
            <a href={studioDetails.reviews.fiverr} target="_blank" rel="noopener noreferrer" className="underline decoration-brand underline-offset-4">View our Fiverr profile</a>
          </div>
        </div>
      </section>
      <HomeFAQs />

      <CTABand 
        title="Ready to create professional fashion and product photography?"
        text="Send your product images and creative brief. Our team will recommend an approach for your ecommerce store, product launch or campaign."
        primary={{ href: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi, I'd like to request a photography sample for my brand.")}`, label: "Request a Free Sample" }}
        secondary={{ href: "/portfolio", label: "View Our Work" }}
        preserveImageQuality
        image="/images/navy-activewear-green-juice.webp"
        imageAlt="AI fashion model wearing a navy workout set and holding a green juice beside outdoor steps and palm plants"
      />
    </>
  );
}

