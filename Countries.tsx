import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { COUNTRIES } from "@/lib/site-data";

export default function Countries() {
  return (
    <section id="countries" className="bg-navy-950 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Countries We Serve"
            title="Near-complete global coverage"
            desc="We cover almost every country worldwide, with deep expertise in these six."
          />
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {COUNTRIES.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.06}>
              <div className="group h-full rounded-xl border border-white/10 bg-navy-800/50 p-6 transition-transform duration-300 hover:-translate-y-1 hover:border-gold-400/40">
                <div className="text-xs font-semibold uppercase tracking-wide text-gold-400">
                  {c.landmark}
                </div>
                <h3 className="mt-2 font-display text-xl font-semibold text-white">
                  {c.name}
                </h3>
                <p className="mt-2 text-sm text-navy-100/75">{c.blurb}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
