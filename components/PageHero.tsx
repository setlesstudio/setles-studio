import { imageDescription } from "@/lib/image-descriptions";
import { getImageProps } from "next/image";
import Image from "next/image";

export default function PageHero({
  homeHero = false,
  handbagPhotos = false,
  footwearPhotos = false,
  preserveImageQuality = false,
  imageQuality,
  mobileImageQuality,
  lightStudio = false,
  lifestylePhotos = false,
  campaignPhotos = false,
  productPhotography = false,
  eyebrow,
  title,
  text,
  children,
  image,
  imageMobile,
  mobileMedia = "(max-width: 767px)",
  imageAlt = "",
  video,
  fullHeight = true,
  animateReveal = false,
  containerClassName = "",
}: {
  homeHero?: boolean;
  handbagPhotos?: boolean;
  footwearPhotos?: boolean;
  preserveImageQuality?: boolean;
  imageQuality?: number;
  mobileImageQuality?: number;
  lightStudio?: boolean;
  lifestylePhotos?: boolean;
  campaignPhotos?: boolean;
  productPhotography?: boolean;
  eyebrow: string;
  title: React.ReactNode;
  text?: React.ReactNode;
  children?: React.ReactNode;
  image?: string;
  imageMobile?: string;
  mobileMedia?: string;
  imageAlt?: string;
  video?: string;
  fullHeight?: boolean;
  animateReveal?: boolean;
  containerClassName?: string;
  isContactPage?: boolean;
  titleClassName?: string;
  textClassName?: string;
}) {

  if (footwearPhotos && image) {
    return (
      <section className="bg-[#f7f7f7] pt-[72px] text-ink lg:pt-0">
        <div className="relative">
          <Image priority sizes="100vw" quality={92} src={image} alt={imageAlt} width={2752} height={1536} className="block h-auto w-full" />
          <div className="relative px-6 py-8 lg:absolute lg:inset-y-0 lg:left-[5%] lg:flex lg:w-[42%] lg:flex-col lg:justify-center lg:px-0 lg:py-6">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="site-compact-title mt-3 font-display text-[clamp(1.3rem,5.5vw,2rem)] font-semibold leading-tight lg:text-[3.2vw]">{title}</h1>
            {text && <p className="mt-5 text-sm leading-relaxed text-ink-soft lg:text-[1.1vw]">{text}</p>}
            {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
          </div>
        </div>
      </section>
    );
  }
  const overlays = (
    <>
      <div className="absolute top-0 left-0 right-0 h-[22%] bg-gradient-to-b from-ink/70 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-[72%] bg-gradient-to-t from-ink/90 to-transparent" />
      <div className="absolute inset-y-0 left-0 w-[52%] bg-gradient-to-r from-ink/75 to-transparent" />
    </>
  );

  const videoBlock = video ? (
    <>
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover object-top"
      >
        <source src={video} type="video/mp4" />
      </video>
      {overlays}
    </>
  ) : null;

  const imageOptions = {
    alt: imageDescription(image, imageAlt),
    fill: true as const,
    sizes: "100vw",
    quality: preserveImageQuality ? 94 : 90,
    loading: "eager" as const,
    unoptimized: Boolean(image && !image.startsWith("/") && preserveImageQuality),
    className: productPhotography || lightStudio || lifestylePhotos ? "object-contain" : "object-cover object-top",
  };
  const desktopProps = image ? getImageProps({ ...imageOptions, src: image }).props : null;
  const mobileProps = imageMobile ? getImageProps({ ...imageOptions, src: imageMobile, quality: mobileImageQuality ?? imageOptions.quality, unoptimized: !imageMobile.startsWith("/") }).props : null;

  if (homeHero && desktopProps) {
    return (
      <section className="relative isolate overflow-hidden bg-ink text-white lg:flex lg:min-h-[clamp(600px,84svh,740px)] lg:items-center">
        <picture className="relative block h-[clamp(280px,48svh,450px)] w-full lg:absolute lg:inset-0 lg:h-full">
          {mobileProps && <source media={mobileMedia} srcSet={mobileProps.srcSet ?? mobileProps.src} sizes={mobileProps.sizes} />}
          <img {...desktopProps} className="object-cover object-top" {...{ fetchpriority: "high" }} />
        </picture>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/65 to-transparent" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[clamp(280px,48svh,450px)] bg-gradient-to-t from-ink via-transparent to-transparent lg:hidden" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(28,24,20,0.92)_0%,rgba(45,25,14,0.76)_25%,rgba(28,24,20,0.52)_43%,rgba(28,24,20,0)_60%)] lg:block" />
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 1440 660" preserveAspectRatio="none" fill="none">
          <defs>
            <linearGradient id="homeHeroTopRibbon" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#F26A1B" stopOpacity="0.13" />
              <stop offset="1" stopColor="#F26A1B" stopOpacity="0.015" />
            </linearGradient>
            <linearGradient id="homeHeroBottomRibbon" x1="0" y1="1" x2="1" y2="0">
              <stop stopColor="#F26A1B" stopOpacity="0.035" />
              <stop offset="1" stopColor="#F26A1B" stopOpacity="0.28" />
            </linearGradient>
            <linearGradient id="homeHeroRibbonLine">
              <stop stopColor="#F26A1B" stopOpacity="0.08" />
              <stop offset="0.48" stopColor="#F26A1B" stopOpacity="0.8" />
              <stop offset="1" stopColor="#F26A1B" stopOpacity="0.04" />
            </linearGradient>
          </defs>
          <path d="M0 166 C82 119 131 142 224 101 C294 70 345 65 440 77 L440 0 H0 Z" fill="url(#homeHeroTopRibbon)" />
          <path d="M0 166 C82 119 131 142 224 101 C294 70 345 65 440 77" stroke="url(#homeHeroRibbonLine)" strokeWidth="1.3" vectorEffect="non-scaling-stroke" />
          <path d="M1005 660 C1160 631 1193 540 1290 517 C1354 501 1407 488 1440 466 V660 Z" fill="url(#homeHeroBottomRibbon)" />
          <path d="M1005 660 C1160 631 1193 540 1290 517 C1354 501 1407 488 1440 466" stroke="url(#homeHeroRibbonLine)" strokeWidth="1.3" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="container-site relative -mt-10 pb-9 lg:mt-0 lg:pb-7 lg:pt-24">
          <div className="w-full lg:w-[54%] xl:w-[53%]">
            <p className="sr-only">{eyebrow}</p>
            <div aria-hidden="true" className="mb-3 h-[3px] w-8 rounded-full bg-brand" />
            <h1 className="site-home-title font-display text-[clamp(1.9rem,5vw,3rem)] font-semibold leading-[1.12] tracking-tight lg:text-[clamp(1.8rem,2.65vw,2.8rem)]">{title}</h1>
            {text && <p className="site-home-description mt-3 max-w-[520px] text-sm leading-[1.5] text-white/90 sm:text-base lg:max-w-none lg:text-[clamp(0.8125rem,1.05vw,1rem)]">{text}</p>}
            {children && <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2.5">{children}</div>}
          </div>
        </div>
      </section>
    );
  }

  if (productPhotography && desktopProps) {
    return (
      <section className="bg-[#f7f7f5] pt-20 text-ink md:pt-24">
        <div className="container-site py-8 md:py-12">
          <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] xl:gap-12">
            <div className="max-w-2xl">
              <p className="eyebrow">{eyebrow}</p>
              <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl xl:text-[3.5rem]">
                {title}
              </h1>
              {text && <p className="mt-5 text-base leading-relaxed text-ink-soft sm:text-lg">{text}</p>}
              {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
            </div>
            <div className="relative overflow-hidden rounded-3xl bg-white ring-1 ring-ink/10 shadow-[0_12px_40px_rgba(25,25,25,0.07)]">
              <picture className="relative mx-auto block aspect-[4/5] w-full sm:aspect-[16/11] lg:aspect-[4/5] xl:aspect-[16/11]">
                {mobileProps && <source media={mobileMedia} srcSet={mobileProps.srcSet ?? mobileProps.src} sizes={mobileProps.sizes} />}
                <img {...desktopProps} {...{ fetchpriority: "high" }} />
              </picture>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if ((campaignPhotos || handbagPhotos) && image) {
    return (
      <section className="bg-cream text-ink lg:text-white">
        <div className="relative pt-20 lg:pt-0">
          <Image priority sizes="100vw" quality={imageQuality ?? 92} src={image} alt={imageAlt} width={handbagPhotos ? 2752 : 2912} height={handbagPhotos ? 1536 : 1440} className="block h-auto w-full" />
          <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-black/65 via-black/15 to-transparent lg:block" />
          <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-28 bg-gradient-to-b from-black/50 to-transparent lg:block" />
          <div className="relative px-6 py-8 lg:absolute lg:inset-y-0 lg:left-[5%] lg:flex lg:w-[44%] lg:flex-col lg:justify-center lg:pb-8 lg:pt-24">
            <p className="eyebrow lg:text-brand">{eyebrow}</p>
            <h1 className={handbagPhotos ? "site-compact-title mt-3 font-display text-3xl font-semibold leading-tight lg:text-[3.2vw]" : "site-compact-title mt-3 font-display text-3xl font-semibold leading-tight xl:text-5xl"}>{title}</h1>
            {text && <p className={handbagPhotos ? "mt-4 text-sm leading-relaxed text-ink-soft lg:text-[1.15vw] lg:text-white/90" : "mt-4 text-sm leading-relaxed text-ink-soft lg:text-white/90 xl:text-lg"}>{text}</p>}
            {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
          </div>
        </div>
      </section>
    );
  }

  if ((lightStudio || lifestylePhotos) && desktopProps) {
    return (
      <section className={lifestylePhotos ? "bg-ink pt-20 text-white md:pt-24" : "bg-[#f7f7f5] pt-20 text-ink md:pt-24"}>
        <div className="relative">
          <picture className="relative mx-auto block h-[420px] w-full md:h-auto md:aspect-[2752/1536]">
            {mobileProps && <source media={mobileMedia} srcSet={mobileProps.srcSet ?? mobileProps.src} />}
            <img {...desktopProps} {...{ fetchpriority: "high" }} />
          </picture>
          <div className="relative px-6 pb-10 pt-8 md:absolute md:inset-0 md:flex md:items-center md:p-0">
            <div className="md:ml-[10%] md:w-[58%] md:-translate-y-6 lg:-translate-y-24">
              <p className={lifestylePhotos ? "eyebrow text-brand" : "eyebrow"}>{eyebrow}</p>
              <h1 className={lifestylePhotos ? "site-compact-title mt-3 font-display text-4xl font-semibold leading-[1.1] tracking-tight md:text-[2.6vw]" : "site-compact-title mt-3 font-display text-4xl font-semibold leading-[1.1] tracking-tight md:text-[3.15vw]"}>{title}</h1>
              {text && <p className={`mt-5 text-base leading-relaxed lg:text-lg ${lifestylePhotos ? "text-white/90" : "text-ink-soft"}`}>{text}</p>}
              {children && <div className="mt-8 flex flex-wrap gap-4">{children}</div>}
            </div>
          </div>
        </div>
      </section>
    );
  }

  const imageBlock = !video && desktopProps ? (
    <>
      <picture className={lightStudio ? "relative block h-[40svh] max-h-[460px] w-full md:absolute md:inset-x-0 md:bottom-5 md:top-24 md:h-auto md:max-h-none" : undefined}>
        {mobileProps && <source media={mobileMedia} srcSet={mobileProps.srcSet ?? mobileProps.src} sizes={mobileProps.sizes} />}
        <img {...desktopProps} {...{ fetchpriority: "high" }} />
      </picture>
      {!lightStudio && overlays}
    </>
  ) : null;

  return (
    <section className={`relative flex ${lightStudio ? "gap-6 bg-[#f7f7f5] pb-12 pt-24 text-ink md:min-h-screen md:justify-center md:pb-20" : `${fullHeight ? "min-h-screen" : "min-h-[560px]"} bg-ink pb-20 pt-28 text-white`} flex-col justify-end overflow-hidden`}>
      {videoBlock}
      {animateReveal && imageBlock ? (
        <div className="absolute inset-0">
          {imageBlock}
        </div>
      ) : imageBlock}
      {!lightStudio && <div
        className="pointer-events-none absolute -right-28 -top-28 h-80 w-80 rounded-full bg-brand/20 blur-3xl"
        aria-hidden
      />}
      <div className="container-site relative">
          <div className={lightStudio ? "md:ml-[10%] md:max-w-[58%]" : undefined}>
            <p className="eyebrow text-brand">{eyebrow}</p>
            <h1 className="mt-2 sm:mt-4 max-w-3xl font-display text-3xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              {title}
            </h1>
            {text && (
              <p className={`mt-5 max-w-2xl text-sm sm:text-lg leading-relaxed ${lightStudio ? "text-ink-soft" : "text-white/65"}`}>
                {text}
              </p>
            )}
            {children && <div className="mt-8 flex flex-wrap gap-4">{children}</div>}
          </div>
      </div>
    </section>
  );
}




