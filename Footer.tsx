import { SITE } from "@/lib/site-data";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="font-display text-lg font-semibold text-white">
            The Overseas <span className="text-gold-400">Visa</span>
          </div>
          <p className="mt-2 max-w-xs text-sm text-navy-200/70">
            Visa &amp; immigration consultancy in Karnal, Haryana, led by {SITE.founder}.
          </p>
        </div>
        <div className="text-sm text-navy-200/70">
          <p>{SITE.address}</p>
          <p className="mt-1">{SITE.phoneDisplay} · {SITE.email}</p>
        </div>
        <div className="flex gap-4 text-sm">
          <a href="#home" className="text-navy-200/70 hover:text-gold-300">Home</a>
          <a href="#about" className="text-navy-200/70 hover:text-gold-300">About</a>
          <a href="#contact" className="text-navy-200/70 hover:text-gold-300">Contact</a>
        </div>
      </div>
      <div className="mx-auto mt-8 max-w-6xl border-t border-white/5 px-6 pt-6 text-xs text-navy-300/60">
        © {new Date().getFullYear()} The Overseas Visa. All rights reserved.
      </div>
    </footer>
  );
}
