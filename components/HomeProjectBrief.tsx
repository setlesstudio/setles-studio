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
  const field = "mt-1 block w-full rounded-xl border border-white/30 bg-black/[0.06] px-3 py-2 text-base font-normal tracking-normal text-white focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-white";
  return (
    <form onSubmit={submit} aria-labelledby="project-brief-heading" className="w-full max-w-lg rounded-2xl border border-white/20 bg-white/[0.035] p-4 text-white shadow-[0_4px_24px_rgba(0,0,0,0.06)] backdrop-blur-[2px] sm:p-5">
      <h2 id="project-brief-heading" className="font-display text-lg font-semibold">Tell us about your project.</h2>
      <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
        <label className="text-sm font-medium">Name<input className={field} name="name" autoComplete="name" required /></label>
        <label className="text-sm font-medium">Email<input className={field} type="email" name="email" autoComplete="email" required /></label>
        <label className="text-sm font-medium sm:col-span-2">Project brief<textarea className={field + " resize-y"} name="message" rows={2} required /></label>
      </div>
      <button type="submit" disabled={status === "sending"} className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-2.5 font-semibold text-ink disabled:opacity-70">
        {status === "sending" ? "Sending…" : "Send brief"} <ArrowRight size={16} aria-hidden="true" />
      </button>
      <p role="status" className="mt-2 text-center text-xs leading-relaxed text-white">
        {status === "sent" ? "Your brief has been sent. We’ll reply to your email." : status === "error" ? <>Your brief couldn’t be sent. Try again or <a className="underline" href={`mailto:${site.email}`}>email us</a>.</> : "We’ll reply by email."}
      </p>
    </form>
  );
}
