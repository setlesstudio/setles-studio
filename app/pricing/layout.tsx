import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI Fashion & Product Photography Pricing | SetlesStudio",
  description: "Compare SetlesStudio’s AI photography packages by price, final image count and included services, or request a quote for a custom project.",
  alternates: {
    canonical: "https://www.setlesstudio.com/pricing",
  },
  openGraph: {
    title: "AI Fashion & Product Photography Pricing | SetlesStudio",
    description: "Compare SetlesStudio’s AI photography packages by price, final image count and included services, or request a quote for a custom project.",
    url: "https://www.setlesstudio.com/pricing",
    siteName: "SetlesStudio",
    images: [
      {
        url: "https://www.setlesstudio.com/images/ai-photography-pricing-banner.webp",
        width: 2752,
        height: 1536,
        alt: "SetlesStudio Pricing & Packages",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Fashion & Product Photography Pricing | SetlesStudio",
    description: "Compare SetlesStudio’s AI photography packages by price, final image count and included services, or request a quote for a custom project.",
    site: "@SetlesStudio",
    creator: "@SetlesStudio",
    images: ["https://www.setlesstudio.com/images/ai-photography-pricing-banner.webp"],
  },
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

