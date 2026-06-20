import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { PROCESS_STEPS } from "@/lib/site-data";

export default function HowItWorks() {
  return (
    <section id="process" className="bg-navy-900 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading eyebrow="How It Works" title="From first call to visa in hand" />
        </Reveal>
        <div className="relative mt-14 grid grid-cols-1 gap-10 sm:grid-cols-4">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-white/10 sm:block" />
          {PROCESS_STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1}>
              <div className="relative text-center sm:text-left">
                <div className="relative z-10 mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gold-400 font-display font-semibold text-navy-950 sm:mx-0">
                  {i + 1}
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm text-navy-100/75">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
