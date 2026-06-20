"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { TESTIMONIALS } from "@/lib/site-data";

export default function Testimonials() {
  const [idx, setIdx] = useState(0);
  const t = TESTIMONIALS[idx];

  return (
    <section className="bg-navy-950 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal>
          <SectionHeading eyebrow="Testimonials" title="What clients say" />
        </Reveal>
        <div className="mt-12 min-h-[200px] rounded-2xl border border-white/10 bg-navy-800/50 p-8 text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.4 }}
            >
              <p className="text-lg text-navy-50/90">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-5 font-semibold text-gold-300">{t.name}</div>
              <div className="text-xs text-navy-200/70">{t.location}</div>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-6 flex justify-center gap-2">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              aria-label={`Show testimonial ${i + 1}`}
              onClick={() => setIdx(i)}
              className={`focus-ring h-2 w-2 rounded-full transition ${
                i === idx ? "bg-gold-400" : "bg-white/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
