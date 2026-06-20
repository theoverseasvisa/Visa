"use client";

import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import { SITE } from "@/lib/site-data";
import { trackEvent } from "./GoogleAnalytics";

const Globe3D = dynamic(() => import("./Globe3D"), { ssr: false });

export default function Hero() {
  const waHref = `https://wa.me/${SITE.phone.replace("+", "")}?text=${encodeURIComponent(
    SITE.whatsappMessage
  )}`;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-navy-950 bg-map-texture pb-16 pt-28 sm:pt-32"
    >
      <div className="bg-grain pointer-events-none absolute inset-0 opacity-30" />
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="font-body text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">
            Karnal, Haryana
          </span>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            Your visa, handled by people who&apos;ve done it a thousand times.
          </h1>
          <p className="mt-5 max-w-lg text-lg text-navy-100/80">
            The Overseas Visa, led by Veer Singh, covers almost every country worldwide —
            with early appointment slots, UK PAP help, and flight &amp; hotel bookings
            built specifically for visa filing.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#contact"
              onClick={() => trackEvent("cta_click", { cta: "free_consultation" })}
              className="focus-ring rounded-full bg-gold-400 px-7 py-3 font-semibold text-navy-950 transition hover:bg-gold-300"
            >
              Get Free Visa Consultation
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent("whatsapp_click", { location: "hero" })}
              className="focus-ring rounded-full border border-navy-300/40 px-7 py-3 font-semibold text-white transition hover:border-gold-400 hover:text-gold-300"
            >
              Chat on WhatsApp
            </a>
            <a
              href={`tel:${SITE.phone}`}
              onClick={() => trackEvent("call_click", { location: "hero" })}
              className="focus-ring rounded-full border border-navy-300/40 px-7 py-3 font-semibold text-white transition hover:border-gold-400 hover:text-gold-300"
            >
              Call Now
            </a>
          </div>
          <div className="mt-10 flex gap-8">
            <Stat value="5000+" label="Visas processed" />
            <Stat value="98%" label="Documentation accuracy" />
            <Stat value="6+" label="Regions covered" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
        >
          <Globe3D />
        </motion.div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-display text-2xl font-semibold text-gold-300">{value}</div>
      <div className="text-xs uppercase tracking-wide text-navy-200/70">{label}</div>
    </div>
  );
}
