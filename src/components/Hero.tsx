import { useEffect, useState } from "react";
import { AREAS, BIZ, HERO_IMAGE } from "../data";
import { track, waLink } from "../lib/track";
import { scrollToId } from "./Nav";
import { GhostButton, GoldButton, IconArrow, IconCheck, IconPhone, IconShield, Img } from "./ui";

const ROTATE = ["first light", "the ceremony", "the photographs", "the last dance"];

export default function Hero() {
  const [y, setY] = useState(0);
  const [word, setWord] = useState(0);

  useEffect(() => {
    const onScroll = () => setY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setWord((w) => (w + 1) % ROTATE.length), 2600);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => track("view_hero", "above the fold"), 1000);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="top" className="relative overflow-hidden pt-[68px]">
      {/* layered ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-[18%] top-[-12%] h-[62vw] w-[62vw] rounded-full bg-[radial-gradient(circle,rgba(138,106,56,.30),transparent_62%)] blur-[10px]" />
        <div className="absolute -right-[14%] top-[22%] h-[52vw] w-[52vw] rounded-full bg-[radial-gradient(circle,rgba(201,139,126,.16),transparent_60%)]" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-espresso" />
        <div
          className="absolute inset-0 opacity-[0.16]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #342E29 1px, transparent 1px), linear-gradient(to bottom, #342E29 1px, transparent 1px)",
            backgroundSize: "88px 88px",
            maskImage: "radial-gradient(ellipse at 50% 30%, black, transparent 78%)",
            WebkitMaskImage: "radial-gradient(ellipse at 50% 30%, black, transparent 78%)",
          }}
        />
      </div>

      <div className="grain relative mx-auto grid max-w-[1240px] items-center gap-10 px-4 pb-14 pt-10 sm:px-6 lg:grid-cols-[1.05fr_.95fr] lg:gap-14 lg:pb-24 lg:pt-16">
        {/* ---------------------------- COPY ---------------------------- */}
        <div>
          <div className="flex items-center gap-3">
            <span className="pulse-dot h-2 w-2 rounded-full bg-gold" />
            <p className="eyebrow">Bridal · Occasions · Editorial · London</p>
          </div>

          <h1 className="mt-6 font-display text-[clamp(2.6rem,7.4vw,4.6rem)] font-medium leading-[0.98] tracking-[-0.015em] text-ivory">
            Makeup that still looks
            <br className="hidden sm:block" /> like <em className="not-italic shimmer">you</em> — from
            <br className="hidden sm:block" />{" "}
            <span className="relative inline-block h-[1.32em] overflow-hidden align-bottom">
              <span
                className="block transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)]"
                style={{ transform: `translateY(-${word * 1.32}em)` }}
              >
                {ROTATE.map((w) => (
                  <span key={w} className="block h-[1.32em] leading-[1.32] text-gold">
                    {w}.
                  </span>
                ))}
              </span>
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-[1.05rem] leading-relaxed text-muted">
            On-location bridal, occasion and editorial makeup across London — Mayfair, Chelsea, Kensington, Richmond
            and just beyond. <span className="text-ivory">A trial before every wedding</span>, a full professional kit
            brought to your door, and skin that still looks like skin in the photographs.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <GoldButton
              onClick={() => {
                track("cta_check_date", "hero");
                scrollToId("date-check");
              }}
              className="w-full sm:w-auto"
            >
              Check my date
              <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </GoldButton>
            <GhostButton
              as="a"
              href={`tel:${BIZ.phoneTel}`}
              onClick={() => track("click_call", "hero")}
              className="w-full sm:w-auto"
            >
              <IconPhone className="h-4 w-4 text-gold" />
              {BIZ.phoneDisplay}
            </GhostButton>
          </div>

          {/* verified trust line */}
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6">
            {[
              { i: <IconShield className="h-4 w-4" />, t: "Trained, qualified & fully insured" },
              { i: <IconCheck className="h-4 w-4" />, t: "A trial before every wedding" },
              { i: <IconCheck className="h-4 w-4" />, t: "A personal reply within 24 hours" },
            ].map((b) => (
              <span key={b.t} className="flex items-center gap-2 text-[0.78rem] tracking-wide text-muted">
                <span className="text-gold">{b.i}</span>
                {b.t}
              </span>
            ))}
          </div>
        </div>

        {/* ---------------------------- IMAGE ---------------------------- */}
        <div className="relative">
          <div
            className="relative mx-auto w-full max-w-[440px] lg:max-w-none"
            style={{ transform: `translateY(${Math.min(y * 0.06, 42)}px)` }}
          >
            <div className="absolute -inset-3 rounded-t-[190px] rounded-b-2xl border border-gold/25" />
            <div className="relative overflow-hidden rounded-t-[180px] rounded-b-xl border border-line bg-surface">
              <Img
                src={HERO_IMAGE}
                eager
                alt="Bridal makeup by Valeria — a London bride with soft, radiant, natural-looking makeup"
                className="h-[58vh] min-h-[380px] w-full object-cover object-top transition-transform duration-[1.4s] hover:scale-[1.04] lg:h-[70vh]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-transparent" />
            </div>

            <div className="floaty absolute -left-2 bottom-8 w-[188px] rounded-xl border border-line bg-espresso/92 p-4 backdrop-blur-md sm:-left-6">
              <p className="text-[0.58rem] uppercase tracking-[0.24em] text-gold">Every wedding</p>
              <p className="mt-1.5 font-display text-[1.35rem] leading-tight text-ivory">A trial, unhurried</p>
              <p className="mt-1 text-[0.72rem] leading-snug text-muted">
                Usually around an hour and a half — until it feels unmistakably you.
              </p>
            </div>

            <a
              href={waLink(BIZ.whatsapp, "Hello Valeria — I'd like to ask about a date.")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("click_whatsapp", "hero-badge")}
              className="absolute -right-1 top-8 rounded-full border border-gold/40 bg-espresso/92 px-4 py-2 text-[0.62rem] uppercase tracking-[0.2em] text-gold backdrop-blur-md transition-colors hover:bg-gold hover:text-espresso sm:-right-5"
            >
              WhatsApp me
            </a>
          </div>
        </div>
      </div>

      {/* ------------------------ AREAS MARQUEE ------------------------ */}
      <div className="relative border-y border-line bg-surface/50 py-3.5">
        <div className="flex w-max marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center" aria-hidden={dup === 1}>
              {["On location across London", ...AREAS, "and just beyond"].map((a, i) => (
                <span key={`${dup}-${a}-${i}`} className="flex items-center">
                  <span className="px-5 text-[0.68rem] uppercase tracking-[0.28em] text-muted">{a}</span>
                  <span className="h-1 w-1 rounded-full bg-gold/60" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}