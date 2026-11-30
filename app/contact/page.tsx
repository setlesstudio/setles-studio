import type { Metadata } from "next";
import ContactPageClient from "./ContactPageClient";

export const metadata: Metadata = {
  title: "Contact SetlesStudio | AI Photography Services for US Brands",
  description: "Share your fashion, beauty or ecommerce photography brief with SetlesStudio. Request a quote or ask about image formats, quantities and delivery.",
  alternates: {
    canonical: "https://www.setlesstudio.com/contact",
  },
  openGraph: {
    title: "Contact SetlesStudio | AI Photography Services for US Brands",
    description: "Share your fashion, beauty or ecommerce photography brief with SetlesStudio. Request a quote or ask about image formats, quantities and delivery.",
    url: "https://www.setlesstudio.com/contact",
    siteName: "SetlesStudio",
    images: [
      {
        url: "https://www.setlesstudio.com/images/portfolio-page-banner.jpeg",
        width: 1200,
        height: 630,
        alt: "Contact SetlesStudio",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact SetlesStudio | AI Photography Services for US Brands",
    description: "Share your fashion, beauty or ecommerce photography brief with SetlesStudio. Request a quote or ask about image formats, quantities and delivery.",
    site: "@SetlesStudio",
    creator: "@SetlesStudio",
    images: ["https://www.setlesstudio.com/images/portfolio-page-banner.jpeg"],
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
