"use client";

import { SITE } from "@/lib/site-data";
import { trackEvent } from "./GoogleAnalytics";

export default function WhatsAppFab() {
  const href = `https://wa.me/${SITE.phone.replace("+", "")}?text=${encodeURIComponent(
    SITE.whatsappMessage
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("whatsapp_click", { location: "fab" })}
      aria-label="Chat with us on WhatsApp"
      className="focus-ring fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-emerald2-500 shadow-lg shadow-emerald2-500/30 transition-transform hover:scale-110"
    >
      <svg viewBox="0 0 24 24" fill="white" className="h-7 w-7">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.94.56 3.74 1.53 5.27L2 22l4.97-1.6a9.86 9.86 0 0 0 5.07 1.38c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.6 14.13c-.24.68-1.4 1.3-1.93 1.38-.49.08-1.1.11-1.78-.11a16 16 0 0 1-2.5-1.04c-3.06-1.5-5.04-4.6-5.2-4.81-.15-.21-1.24-1.65-1.24-3.15s.78-2.24 1.06-2.54c.27-.3.6-.37.8-.37h.58c.19 0 .44-.07.69.52.26.6.87 2.13.95 2.28.08.15.13.33.03.53-.1.2-.16.32-.31.49-.16.18-.33.4-.47.54-.15.15-.31.31-.13.61.18.3.83 1.35 1.79 2.19 1.23 1.08 2.27 1.42 2.59 1.58.32.16.51.13.7-.08.2-.21.83-.96 1.06-1.29.22-.32.45-.27.75-.16.31.11 1.95.92 2.29 1.08.33.17.55.25.63.39.08.14.08.79-.16 1.47z"/>
      </svg>
    </a>
  );
}
