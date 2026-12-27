"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/data";

export default function HomeProjectBrief() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: fields.get("name"), email: fields.get("email"), message: fields.get("message"), service: "Homepage project brief" }),
      });
      if (!response.ok) throw new Error("Delivery failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }
  const field = "mt-1 block w-full rounded-full border border-white/25 bg-black/15 px-3 py-1 text-base font-normal tracking-normal text-white focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-white";
  return (
    <form onSubmit={submit} aria-labelledby="project-brief-heading" className="flex w-full max-w-[780px] flex-col rounded-2xl border border-brand/40 bg-[linear-gradient(120deg,rgba(242,106,27,0.24),rgba(64,30,12,0.24)_60%,rgba(28,24,20,0.20))] p-4 text-white shadow-[0_8px_28px_rgba(0,0,0,0.12)] backdrop-blur-[8px] sm:h-[350px] sm:p-5">
      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/90">Start a project</p>
      <h2 id="project-brief-heading" className="mt-1 font-display text-lg font-semibold leading-tight">Tell us what you’re launching.</h2>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        <label className="text-sm font-medium leading-tight">Name<input className={field} name="name" autoComplete="name" required /></label>
        <label className="text-sm font-medium leading-tight">Email<input className={field} type="email" name="email" autoComplete="email" required /></label>
        <label className="text-sm font-medium leading-tight sm:col-span-2">What are you launching?<textarea className={field + " !rounded-xl resize-none"} name="message" rows={2} required /></label>
      </div>
      <button type="submit" disabled={status === "sending"} className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-brand-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:opacity-70">
        {status === "sending" ? "Sending…" : "Send brief"} <ArrowRight size={16} aria-hidden="true" />
      </button>
      <p role="status" className="mt-1.5 text-center text-xs leading-tight text-white">
        {status === "sent" ? "Your brief has been sent. We’ll reply to your email." : status === "error" ? <>Your brief couldn’t be sent. Try again or <a className="underline" href={`mailto:${site.email}`}>email us</a>.</> : "We’ll reply by email."}
      </p>
    </form>
  );
}
