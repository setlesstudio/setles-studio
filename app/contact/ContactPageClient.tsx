"use client";

import { useState } from "react";
import { CheckCircle2, Send, Mail, Clock } from "lucide-react";
import { site } from "@/lib/data";
import Image from "next/image";

const inputCls =
  "w-full rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-[15px] outline-none transition-colors placeholder:text-ink/30 focus:border-brand";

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
      <div className="card flex flex-col items-center p-8 text-center">
        <CheckCircle2 size={42} className="text-brand" />
        <h2 className="mt-3 font-display text-2xl font-semibold">Inquiry Sent!</h2>
        <p className="mt-2 max-w-sm text-sm text-ink-soft">
          Thank you for reaching out. We&apos;ll get back to you within 24 hours.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="btn-outline mt-5">
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form className="card grid gap-3 p-4 sm:p-6" onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your Name" required htmlFor="name">
          <input id="name" name="name" autoComplete="name" required placeholder="Your full name" className={inputCls} />
        </Field>
        <Field label="Email or WhatsApp Number" required htmlFor="contact">
          <input id="contact" name="contact" autoCapitalize="none" spellCheck={false} required placeholder="you@yourbrand.com or +1 234 567 8900" className={inputCls} />
        </Field>
      </div>

      <Field label="Product Category" htmlFor="service">
        <select id="service" name="service" defaultValue="" className={inputCls}>
          <option value="">Choose a category (optional)</option>
          <option value="Clothing and apparel">Clothing and apparel</option>
          <option value="Skincare and beauty">Skincare and beauty</option>
          <option value="Footwear">Footwear</option>
          <option value="Handbags and accessories">Handbags and accessories</option>
          <option value="Other ecommerce products">Other ecommerce products</option>
        </select>
      </Field>

      <Field label="Tell Us About Your Project" required htmlFor="message">
        <textarea
          id="message"
          name="message"
          rows={2}
          required
          placeholder="Briefly describe your products and the photos or videos you need. You can share product images or reference links after we reply."
          className={inputCls}
        />
      </Field>

      {status === "error" && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{errorMsg}</p>
      )}

      <button type="submit" disabled={status === "loading"} className="btn-primary w-full disabled:opacity-60">
        {status === "loading" ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            Sending…
          </>
        ) : (
          <>
            Send Message <Send size={15} />
          </>
        )}
      </button>
      <p className="text-center text-xs text-ink-soft">
        We usually reply within 24 hours. Your details are used only to respond to your enquiry.{" "}
        <a href="/privacy" className="underline underline-offset-2">Privacy Policy</a>.
      </p>
    </form>
  );
}

export default function ContactPageClient() {
  return (
    <main className="pb-8 sm:pb-10">
      <section className="relative mt-[72px] h-[150px] overflow-hidden bg-ink text-white sm:h-[180px] lg:h-[200px]" aria-labelledby="contact-heading">
        <Image
          src="/images/portfolio-page-banner.jpeg"
          alt="SetlesStudio creative photography work"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/15" />
        <div className="container-site relative flex h-full flex-col justify-center">
          <p className="eyebrow text-brand">Contact Us</p>
          <h1 id="contact-heading" className="mt-2 max-w-2xl font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            Let&apos;s Discuss Your <span className="text-brand">Project</span>
          </h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/90 sm:text-base">
            Tell us what you need. We&apos;ll review your enquiry and get back to you within 24 hours.
          </p>
        </div>
      </section>

      <div className="container-site mt-6">
        <div className="mx-auto max-w-3xl">
          <ProjectForm />

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-sm text-ink-soft">
          <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 hover:text-brand">
            <Mail size={15} /> {site.email}
          </a>
          <span className="inline-flex items-center gap-2">
            <Clock size={15} /> Response within 24 hours
          </span>
          </div>
        </div>
      </div>
    </main>
  );
}
