"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { SITE } from "@/lib/site-data";
import { trackEvent } from "./GoogleAnalytics";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      country: (form.elements.namedItem("country") as HTMLSelectElement).value,
      visaType: (form.elements.namedItem("visaType") as HTMLSelectElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      trackEvent("lead_form_submit", { country: data.country, visaType: data.visaType });
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="bg-navy-950 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Contact Us"
            title="Tell us where you want to go"
            desc="Fill the form, or reach us directly — we usually respond within a few hours."
          />
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2">
          <Reveal>
            <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-white/10 bg-navy-800/40 p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input name="name" required placeholder="Full name" className="input" />
                <input name="phone" required placeholder="Phone number" className="input" />
              </div>
              <input name="email" type="email" placeholder="Email address" className="input" />
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <select name="country" defaultValue="" required className="input">
                  <option value="" disabled>
                    Country interested in
                  </option>
                  <option>United Kingdom</option>
                  <option>United States</option>
                  <option>Canada</option>
                  <option>Australia</option>
                  <option>New Zealand</option>
                  <option>Schengen / Europe</option>
                  <option>Other</option>
                </select>
                <select name="visaType" defaultValue="" required className="input">
                  <option value="" disabled>
                    Visa type
                  </option>
                  <option>Tourist Visa</option>
                  <option>Business Visa</option>
                  <option>Visitor Visa</option>
                  <option>Early Appointment Slot</option>
                  <option>UK PAP Assistance</option>
                </select>
              </div>
              <textarea
                name="message"
                rows={4}
                placeholder="Tell us a bit about your travel plan"
                className="input"
              />
              <button
                type="submit"
                disabled={status === "sending"}
                className="focus-ring w-full rounded-full bg-gold-400 px-7 py-3 font-semibold text-navy-950 transition hover:bg-gold-300 disabled:opacity-60"
              >
                {status === "sending" ? "Sending..." : "Get Free Visa Consultation"}
              </button>
              {status === "sent" && (
                <p className="text-sm text-emerald2-400">
                  Thanks! We&apos;ve received your details and will reach out shortly.
                </p>
              )}
              {status === "error" && (
                <p className="text-sm text-red-400">
                  Something went wrong. Please WhatsApp or call us directly.
                </p>
              )}
            </form>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-6">
            <div className="rounded-2xl border border-white/10 bg-navy-800/40 p-6">
              <h3 className="font-display text-lg font-semibold text-white">Reach us directly</h3>
              <ul className="mt-4 space-y-3 text-sm text-navy-100/80">
                <li>📞 {SITE.phoneDisplay}</li>
                <li>✉️ {SITE.email}</li>
                <li>📍 {SITE.address}</li>
              </ul>
            </div>
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <iframe
                title="The Overseas Visa location"
                src="https://www.google.com/maps?q=Shiv+Colony+Kaithal+Road+Karnal+Haryana+132001&output=embed"
                width="100%"
                height="260"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
