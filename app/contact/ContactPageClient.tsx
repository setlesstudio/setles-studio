"use client";

import { useState } from "react";
import {
  Mail,
  Clock,
  Globe,
  CheckCircle2,
  Send,
  ImageIcon,
  ShieldCheck,
  Zap,
  Repeat2,
  DollarSign,
  TrendingUp,
  Plus,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import CTABand from "@/components/CTABand";
import { site } from "@/lib/data";

// ─── Constants ────────────────────────────────────────────────────────────────

const WHY_ITEMS = [
  { icon: ImageIcon, title: "Product Detail Review", text: "We review finished images against the product photos and detail references you provide." },
  { icon: ShieldCheck, title: "Creative Direction", text: "Model styling, backgrounds and compositions are planned around your brand brief." },
  { icon: Zap, title: "Clear Project Schedule", text: "Image quantities, review stages and delivery dates are discussed before production." },
  { icon: Repeat2, title: "Consistent Visual Style", text: "Shared model references, lighting and styling help connect images across a collection." },
  { icon: DollarSign, title: "Custom Project Scope", text: "Choose the image quantity and creative direction that fit your products and campaign." },
  { icon: TrendingUp, title: "Remote Collaboration", text: "Work with our team remotely from the United States and worldwide." },
];

const CONTACT_FAQS = [
  {
    "q": "How do I start an AI fashion or product photography project?",
    "a": "Share your brand name, product photos, image quantity, preferred visual style and intended use through the contact form or WhatsApp. Our team will review the brief and discuss the next steps."
  },
  {
    "q": "Do you provide AI photography services for US brands remotely?",
    "a": "Yes. SetlesStudio works remotely with clothing, beauty and ecommerce brands across the United States and worldwide. You can share product images and creative references online."
  },
  {
    "q": "What information should I include in my enquiry?",
    "a": "Include your product category, clear product photos, the number of images you need, important details to preserve, preferred model or background references and your target launch date."
  },
  {
    "q": "Can you handle larger ecommerce catalog projects?",
    "a": "We can review larger product catalogs and plan the work in agreed stages. Share the number of products, image requirements and deadline so we can assess the scope and schedule."
  },
  {
    "q": "Can you sign a non disclosure agreement?",
    "a": "If your project requires an NDA, mention it in your enquiry. We can discuss the document and confidentiality requirements before reviewing sensitive project materials."
  },
  {
    "q": "How are revisions, pricing and delivery dates confirmed?",
    "a": "The quote sets out the agreed deliverables, revision scope and schedule before production begins. These details depend on the number of images, product complexity and creative requirements."
  }
];

// ─── Input styles (matching existing ContactForm) ─────────────────────────────
const inputCls =
  "w-full rounded-2xl border border-ink/15 bg-white px-4 py-3 text-[15px] outline-none transition-colors placeholder:text-ink/30 focus:border-brand";

function Field({
  label,
  required,
  htmlFor,
  children,
}: {
  label: string;
  required?: boolean;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold">
        {label}
        {required && <span className="ml-0.5 text-brand">*</span>}
      </label>
      {children}
    </div>
  );
}

// ─── FAQ Accordion (reuses same pattern as existing FAQ component) ─────────────
function ContactFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto grid max-w-4xl gap-4">
      {CONTACT_FAQS.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className={`card overflow-hidden transition-colors ${isOpen ? "border-brand/30" : ""}`}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
            >
              <span className="font-semibold">{f.q}</span>
              <Plus size={18} className={`shrink-0 text-brand transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`} />
            </button>
            {isOpen && (
              <p className="px-6 pb-6 text-[15px] leading-relaxed text-ink-soft">{f.a}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── Main Form ────────────────────────────────────────────────────────────────
function ProjectForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "loading") return;

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        form.reset();
        setStatus("success");
      } else {
        const json = await res.json().catch(() => ({}));
        setErrorMsg(json.error || "Something went wrong while sending your inquiry. Please try again.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Something went wrong while sending your inquiry. Please try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="card flex flex-col items-center p-12 text-center">
        <CheckCircle2 size={48} className="text-brand" />
        <h2 className="mt-4 font-display text-2xl font-semibold">Inquiry Sent!</h2>
        <p className="mt-2 max-w-sm text-ink-soft">
          Thank you! Your project inquiry has been sent successfully. We&apos;ll get back to you within 24 hours.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn-outline mt-6"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form className="card grid gap-5 p-8 sm:p-10" onSubmit={handleSubmit}>
      <Field label="Brand Name or Website URL" required htmlFor="brand">
        <input
          id="brand"
          name="brand"
          autoComplete="organization"
          required
          placeholder="Your brand name or yourbrand.com"
          className={inputCls}
        />
      </Field>

      <Field label="Your Name" required htmlFor="name">
        <input
          id="name"
          name="name"
          autoComplete="name"
          required
          placeholder="Your full name"
          className={inputCls}
        />
      </Field>

      <Field label="Email or WhatsApp Number" required htmlFor="contact">
        <input
          id="contact"
          name="contact"
          autoCapitalize="none"
          spellCheck={false}
          required
          placeholder="you@yourbrand.com or +1 234 567 8900"
          className={inputCls}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Product Category" htmlFor="service">
          <select id="service" name="service" defaultValue="" className={inputCls}>
            <option value="">Choose a category</option>
            <option value="Clothing and apparel">Clothing and apparel</option>
            <option value="Skincare and beauty">Skincare and beauty</option>
            <option value="Footwear">Footwear</option>
            <option value="Handbags and accessories">Handbags and accessories</option>
            <option value="Other ecommerce products">Other ecommerce products</option>
          </select>
        </Field>
        <Field label="Number of Final Images" htmlFor="images">
          <select id="images" name="images" defaultValue="" className={inputCls}>
            <option value="">Not decided yet</option>
            <option value="1–10">1–10</option>
            <option value="11–20">11–20</option>
            <option value="21–50">21–50</option>
            <option value="51–100">51–100</option>
            <option value="100+">100+</option>
          </select>
        </Field>
        <Field label="Target Launch Date" htmlFor="deadline">
          <input id="deadline" name="deadline" type="date" className={inputCls} />
        </Field>
        <Field label="Estimated Budget (USD)" htmlFor="budget">
          <select id="budget" name="budget" defaultValue="" className={inputCls}>
            <option value="">Prefer to discuss</option>
            <option value="Under $300">Under $300</option>
            <option value="$300–$799">$300–$799</option>
            <option value="$800–$1,999">$800–$1,999</option>
            <option value="$2,000+">$2,000+</option>
          </select>
        </Field>
      </div>

      <Field label="Project Details" required htmlFor="message">
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="How many products or SKUs do you have? What image styles do you need (studio, model, lifestyle or campaign)? Include a product photo or reference link if available."
          className={inputCls}
        />
      </Field>

      {status === "error" && (
        <p role="alert" className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-primary w-full disabled:opacity-60"
      >
        {status === "loading" ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            Sending…
          </>
        ) : (
          <>
            Send Project <Send size={15} />
          </>
        )}
      </button>

      <p className="text-center text-xs text-ink-soft">
        We reply within 24 hours. We use your details to respond to this enquiry. See our <a href="/privacy" className="underline underline-offset-2">Privacy Policy</a>.
      </p>
    </form>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ContactPageClient() {
  return (
    <>

      <PageHero
        eyebrow="Contact Us"
        title={
          <>
            Start Your AI Fashion &amp; Product{" "}
            <span className="text-brand">Photography Project</span>
          </>
        }
        text="Share your product photos and creative brief to discuss a photography sample or project quote. We work remotely with brands across the United States and worldwide."
        image="/images/project_image.jpeg"
        imageMobile="/images/project_image.jpeg"
        animateReveal
      />

      {/* Form + Contact Info */}
      <section className="container-site grid gap-12 py-24 lg:grid-cols-[1fr_1.6fr]">
        {/* Left: contact info */}
        <Reveal className="space-y-6">
          <div>
            <p className="eyebrow">Get in Touch</p>
            <h2 className="mt-2 font-display text-2xl font-semibold leading-tight sm:text-3xl">
              Tell Us About Your Photography Project
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Share your product category, image requirements and creative direction. Our team will review your brief and discuss a suitable project scope.
            </p>
          </div>

          {/* Contact cards */}
          {[
            { icon: Mail,  label: "Email",         value: site.email, href: `mailto:${site.email}` },
            { icon: Clock, label: "Response Time", value: "Within 24 Hours",        href: null },
            { icon: Globe, label: "Availability",  value: "United States and worldwide, remote", href: null },
          ].map(({ icon: Icon, label, value, href }) => (
            <div key={label} className="flex gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand">
                <Icon size={20} />
              </span>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-ink-soft">{label}</p>
                {href ? (
                  <a href={href} className="mt-0.5 font-semibold text-ink underline decoration-brand">
                    {value}
                  </a>
                ) : (
                  <p className="mt-0.5 font-semibold">{value}</p>
                )}
              </div>
            </div>
          ))}

          {/* What happens next */}
          <div className="card p-6 text-sm leading-relaxed text-ink-soft">
            <p className="font-bold text-ink">What happens next?</p>
            <ol className="mt-3 list-decimal space-y-2 pl-4">
              <li>We review your products and goals.</li>
              <li>You get a tailored proposal and timeline.</li>
              <li>If a sample is suitable for your brief, we confirm its scope and timing before production.</li>
            </ol>
          </div>
        </Reveal>

        {/* Right: form */}
        <Reveal delay={0.1}>
          <ProjectForm />
        </Reveal>
      </section>

      {/* Why Work With Us */}
      <section className="bg-cream py-20">
        <div className="container-site">
          <SectionHeading
            eyebrow="Why Work With Us"
            title="Professional Photography Services for Your Brand"
            text="Our team combines creative direction, AI image production and careful review to create product and fashion visuals based on your brand references."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_ITEMS.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.07}>
                <div className="card h-full p-6">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand">
                    <item.icon size={20} />
                  </span>
                  <h3 className="mt-4 font-semibold">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-site py-20">
        <SectionHeading
          eyebrow="FAQ"
          title="AI Fashion and Product Photography Service FAQs"
          text="Answers about remote projects, product references, quotes, revisions and working with SetlesStudio."
        />
        <div className="mt-12">
          <ContactFAQ />
        </div>
      </section>

      <CTABand
        title="Ready to Discuss Your Photography Project?"
        text="Tell us what you sell, the images you need and where you plan to use them. Our team will help you plan the next step."
        primary={{
          href: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent("Hi, I'd like to book a free consultation about AI fashion photography for my brand.")}`,
          label: "Book a Free Consultation",
        }}
        image="/images/contact-page-last-section.jpeg"
      />
    </>
  );
}
