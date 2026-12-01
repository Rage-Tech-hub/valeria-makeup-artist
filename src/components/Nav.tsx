import { useEffect, useState } from "react";
import { BIZ } from "../data";
import { track, waLink } from "../lib/track";
import { IconArrow, IconPhone, IconWhatsApp, Monogram } from "./ui";

const LINKS = [
  { id: "why-you", label: "Why me" },
  { id: "services", label: "Services" },
  { id: "work", label: "Work" },
  { id: "how", label: "How it works" },
  { id: "faq", label: "FAQ" },
];

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 78;
  window.scrollTo({ top, behavior: "smooth" });
}

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState("");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      setSolid(h.scrollTop > 40);
      setProgress(Math.min(100, (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)) * 100));
      let cur = "";
      LINKS.forEach((l) => {
        const el = document.getElementById(l.id);
        if (el && el.getBoundingClientRect().top <= 140) cur = l.id;
      });
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? "border-b border-line/90 bg-espresso/92 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-[1240px] items-center gap-4 px-4 sm:px-6">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-3"
          aria-label="Valeria — Makeup Artist, London. Back to top."
        >
          <Monogram size={36} />
          <span className="hidden leading-tight sm:block">
            <span className="block font-display text-[1.05rem] tracking-wide text-ivory">Valeria</span>
            <span className="block text-[0.55rem] uppercase tracking-[0.3em] text-gold">Makeup Artist · London</span>
          </span>
        </a>

        <nav className="ml-auto hidden items-center gap-7 lg:flex" aria-label="Sections">
          {LINKS.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToId(l.id);
              }}
              className={`relative text-[0.72rem] uppercase tracking-[0.2em] transition-colors duration-300 ${
                active === l.id ? "text-gold" : "text-muted hover:text-ivory"
              }`}
            >
              {l.label}
              <span
                className={`absolute -bottom-2 left-0 h-px bg-gold transition-all duration-300 ${
                  active === l.id ? "w-full" : "w-0"
                }`}
              />
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2.5 lg:ml-0">
          <a
            href={`tel:${BIZ.phoneTel}`}
            onClick={() => track("click_call", "nav")}
            className="hidden items-center gap-2 text-[0.82rem] tracking-wide text-ivory transition-colors hover:text-gold md:flex"
          >
            <IconPhone className="h-4 w-4 text-gold" />
            {BIZ.phoneDisplay}
          </a>
          <a
            href={`tel:${BIZ.phoneTel}`}
            onClick={() => track("click_call", "nav-icon")}
            aria-label={`Call ${BIZ.phoneDisplay}`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-gold transition-colors hover:border-gold md:hidden"
          >
            <IconPhone className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => {
              track("cta_check_date", "nav");
              scrollToId("date-check");
            }}
            className="group relative overflow-hidden rounded-full bg-gradient-to-r from-golddeep via-gold to-golddeep px-4 py-2.5 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-espresso transition-shadow duration-300 hover:shadow-[0_8px_28px_-8px_rgba(200,168,106,.8)] sm:px-6"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <span className="relative">Check my date</span>
          </button>
        </div>
      </div>
      <div className="h-px w-full bg-line/60">
        <div
          className="h-px bg-gradient-to-r from-golddeep to-gold transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  );
}

export function MobileBar() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-line bg-espresso/96 px-3 pb-[calc(env(safe-area-inset-bottom)+10px)] pt-2.5 backdrop-blur-xl transition-transform duration-500 md:hidden ${
        show ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="flex items-center gap-2.5">
        <a
          href={`tel:${BIZ.phoneTel}`}
          onClick={() => track("click_call", "sticky-bar")}
          className="flex flex-1 items-center justify-center gap-2 rounded-full border border-line bg-surface py-3 text-[0.72rem] uppercase tracking-[0.16em] text-ivory active:scale-[0.98]"
        >
          <IconPhone className="h-4 w-4 text-gold" /> Call
        </a>
        <a
          href={waLink(BIZ.whatsapp, "Hello Valeria — I'd like to ask about a date.")}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("click_whatsapp", "sticky-bar")}
          aria-label="Message on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface text-gold active:scale-[0.98]"
        >
          <IconWhatsApp className="h-5 w-5" />
        </a>
        <button
          type="button"
          onClick={() => {
            track("cta_check_date", "sticky-bar");
            scrollToId("date-check");
          }}
          className="flex flex-[1.35] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-golddeep via-gold to-golddeep py-3 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-espresso active:scale-[0.98]"
        >
          Check my date <IconArrow className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}