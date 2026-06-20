import Reveal from "./Reveal";
import { SITE } from "@/lib/site-data";

const BADGES = [
  "Honest, document-first guidance",
  "Direct WhatsApp access to the founder",
  "Refusal-case experience",
  "Transparent pricing, no hidden fees",
];

export default function About() {
  return (
    <section id="about" className="bg-navy-900 py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <span className="font-body text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">
            About Us
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
            Built by {SITE.founder}, for travellers who can&apos;t afford a wrong move.
          </h2>
          <p className="mt-5 text-navy-100/80">
            {SITE.founder} founded The Overseas Visa in Karnal after seeing how often good
            applicants lost time and money to vague advice and missed deadlines. Today the
            firm handles tourist, business and visitor visas across the UK, USA, Canada,
            Australia, New Zealand and the Schengen area — plus specialised services like
            early appointment booking and UK PAP support that most agencies don&apos;t touch.
          </p>
          <ul className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {BADGES.map((b) => (
              <li key={b} className="flex items-start gap-2 text-sm text-navy-100/85">
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gold-400" />
                {b}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="relative rounded-2xl border border-white/10 bg-navy-800/60 p-8">
            <div className="font-display text-5xl font-semibold text-gold-300">&ldquo;</div>
            <p className="mt-2 text-lg text-navy-50/90">
              Every visa file tells a story. My job is to make sure the embassy reads
              yours the right way.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gold-400 font-display font-semibold text-navy-950">
                VS
              </div>
              <div>
                <div className="text-sm font-semibold text-white">{SITE.founder}</div>
                <div className="text-xs text-navy-200/70">Founder &amp; CEO, The Overseas Visa</div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
