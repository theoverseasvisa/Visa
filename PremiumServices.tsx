import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { PREMIUM_SERVICES } from "@/lib/site-data";

export default function PremiumServices() {
  return (
    <section id="premium" className="relative overflow-hidden bg-navy-950 py-20 sm:py-28">
      <div className="absolute inset-0 bg-map-texture" />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="Premium Services"
            title="What sets us apart"
            desc="These are the services most agencies don't offer — and where we spend most of our energy."
          />
        </Reveal>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {PREMIUM_SERVICES.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <div className="flex h-full gap-4 rounded-xl border border-gold-400/20 bg-navy-800/60 p-6 transition-transform hover:-translate-y-1 hover:border-gold-400/50">
                <span className="font-display text-3xl font-semibold text-gold-400/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">{p.title}</h3>
                  <p className="mt-2 text-sm text-navy-100/75">{p.desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
