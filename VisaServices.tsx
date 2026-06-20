import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { VISA_TYPES } from "@/lib/site-data";

export default function VisaServices() {
  return (
    <section id="services" className="bg-navy-900 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Visa Services"
            title="Three core categories, handled properly"
          />
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {VISA_TYPES.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08}>
              <div className="h-full rounded-xl border border-white/10 bg-navy-800/40 p-7 text-center transition-transform hover:-translate-y-1">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold-400/15 text-gold-300">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 2 3 7v6c0 5 4 8 9 9 5-1 9-4 9-9V7z" />
                  </svg>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">{v.title}</h3>
                <p className="mt-2 text-sm text-navy-100/75">{v.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
