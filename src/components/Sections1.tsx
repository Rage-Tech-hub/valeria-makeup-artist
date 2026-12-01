import { useCallback, useEffect, useState } from "react";
import { BIZ, PAINS, PORTFOLIO, SERVICES } from "../data";
import { track } from "../lib/track";
import { scrollToId } from "./Nav";
import EnquiryForm from "./EnquiryForm";
import {
  GhostButton,
  IconArrow,
  IconCheck,
  IconClock,
  IconClose,
  IconExternal,
  IconSpark,
  Img,
  Reveal,
  SectionHead,
} from "./ui";

/* =============================== DATE CHECK =============================== */
export function DateCheck() {
  return (
    <section id="date-check" className="relative scroll-mt-24 overflow-hidden py-16 sm:py-20">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_0%,rgba(138,106,56,.22),transparent_60%)]" />
      <div className="mx-auto grid max-w-[1140px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_minmax(380px,460px)]">
        <div>
          <Reveal>
            <p className="eyebrow">The one thing to do next</p>
          </Reveal>
          <Reveal delay={70}>
            <h2 className="mt-4 font-display text-[clamp(2.1rem,5vw,3.3rem)] leading-[1.04] text-ivory">
              Before anything else —<br />
              <span className="text-gold">is your date free?</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-5 max-w-lg text-[1.02rem] leading-relaxed text-muted">
              Saturdays go first, and I only take one wedding a day. Send three details and I will tell you straight
              away whether I am free, what the day would involve, and what it would cost.
            </p>
          </Reveal>
          <div className="mt-8 space-y-3.5">
            {[
              { i: <IconClock className="h-4 w-4" />, t: "A personal reply, usually within 24 hours", s: "Written by me. Never an auto-responder." },
              { i: <IconSpark className="h-4 w-4" />, t: "No obligation, no hard sell", s: "If I am booked, I will say so and point you somewhere sensible." },
              { i: <IconCheck className="h-4 w-4" />, t: "Dates held with a 20% deposit", s: "Most brides book three to six months ahead." },
            ].map((r, i) => (
              <Reveal key={r.t} delay={180 + i * 70}>
                <div className="flex gap-3.5 border-l border-line pl-4">
                  <span className="mt-0.5 text-gold">{r.i}</span>
                  <span>
                    <span className="block text-[0.95rem] text-ivory">{r.t}</span>
                    <span className="block text-[0.82rem] text-muted">{r.s}</span>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={120}>
          <EnquiryForm id="form-top" variant="full" />
        </Reveal>
      </div>
    </section>
  );
}

/* ============================= PAIN → SOLUTION ============================ */
export function PainSolution() {
  return (
    <section id="why-you" className="scroll-mt-24 bg-paper py-20 text-ink sm:py-28">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        <SectionHead
          dark
          eyebrow="Why brides change makeup artist"
          title={
            <>
              Three things go wrong.
              <br />
              <span className="text-golddeep">Here is how I work instead.</span>
            </>
          }
          lede="These are not invented complaints. They are the recurring ones in public bridal-makeup threads and on published competitor price lists — the reasons brides walk away from a trial and start again."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {PAINS.map((p, i) => (
            <Reveal key={p.n} delay={i * 110}>
              <article className="group flex h-full flex-col rounded-2xl border border-paperline bg-white p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-golddeep/40 hover:shadow-[0_26px_60px_-34px_rgba(43,39,36,.5)]">
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-[2.6rem] leading-none text-paperline transition-colors duration-500 group-hover:text-gold/60">
                    {p.n}
                  </span>
                  <span className="rounded-full bg-terracotta/10 px-3 py-1 text-[0.58rem] uppercase tracking-[0.2em] text-terracotta">
                    The complaint
                  </span>
                </div>

                <h3 className="mt-5 font-display text-[1.6rem] leading-tight text-ink">{p.complaint}</h3>
                <p className="mt-3 text-[0.88rem] leading-relaxed text-inkmuted">{p.where}</p>

                <blockquote className="mt-5 border-l-2 border-terracotta/40 pl-4 text-[0.86rem] italic leading-relaxed text-inkmuted">
                  {p.quote}
                  <a
                    href={p.src}
                    target="_blank"
                    rel="noopener noreferrer nofollow"
                    onClick={() => track("source_click", p.srcLabel)}
                    className="mt-2 flex items-center gap-1.5 text-[0.68rem] not-italic uppercase tracking-[0.14em] text-golddeep hover:underline"
                  >
                    {p.srcLabel} <IconExternal className="h-3 w-3" />
                  </a>
                </blockquote>

                <div className="mt-auto pt-7">
                  <div className="h-px w-full bg-paperline" />
                  <p className="mt-5 flex items-center gap-2 text-[0.6rem] uppercase tracking-[0.22em] text-golddeep">
                    <IconCheck className="h-3.5 w-3.5" /> How I work
                  </p>
                  <h4 className="mt-2 font-display text-[1.35rem] leading-snug text-ink">{p.fix}</h4>
                  <p className="mt-2 text-[0.9rem] leading-relaxed text-inkmuted">{p.fixCopy}</p>
                  {p.draft && (
                    <p className="mt-4 rounded-lg border border-dashed border-amber/70 bg-amber/10 px-3 py-2 text-[0.66rem] uppercase leading-relaxed tracking-[0.12em] text-[#8a6412]">
                      Draft promise — owner approval required before launch
                    </p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================ SERVICES ================================ */
export function Services() {
  const enquire = (name: string) => {
    track("service_enquiry", name);
    window.dispatchEvent(new CustomEvent("prefill-occasion", { detail: name }));
    scrollToId("date-check");
  };

  return (
    <section id="services" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_10%,rgba(201,139,126,.12),transparent_55%)]" />
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionHead
          eyebrow="What I do"
          title={
            <>
              Six ways I work —<br /> each built to last the day
            </>
          }
          lede="Every booking is on location, with a full professional kit, and built around the light you will actually be standing in. Prices are quoted per date, per venue and per party — you get the number in writing before you commit."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={(i % 3) * 90}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/45">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Img
                    src={s.img}
                    alt={s.alt}
                    className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.07]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/25 to-transparent" />
                  <h3 className="absolute bottom-4 left-5 right-5 font-display text-[1.7rem] leading-tight text-ivory">
                    {s.name}
                  </h3>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[0.9rem] leading-relaxed text-muted">{s.copy}</p>
                  <ul className="mt-4 space-y-2">
                    {s.inc.map((x) => (
                      <li key={x} className="flex items-start gap-2 text-[0.82rem] text-ivory/85">
                        <IconCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                        {x}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                    <button
                      type="button"
                      onClick={() => enquire(s.name)}
                      className="gold-underline text-[0.72rem] uppercase tracking-[0.18em] text-gold"
                    >
                      Enquire about this
                    </button>
                    <span className="text-[0.66rem] uppercase tracking-[0.14em] text-muted">Price on enquiry</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-8 text-center text-[0.88rem] text-muted">
            Also available: the{" "}
            <a
              href="https://makeup-artist-london.co.uk/natural-makeup-masterclass/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold gold-underline"
            >
              Natural &amp; Organic Makeup Masterclass
            </a>{" "}
            and{" "}
            <a
              href="https://makeup-artist-london.co.uk/makeup-consultation/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold gold-underline"
            >
              makeup consultation &amp; personal shopping
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* =============================== PORTFOLIO ================================ */
export function Portfolio() {
  const [open, setOpen] = useState<number | null>(null);

  const move = useCallback(
    (d: number) => setOpen((o) => (o === null ? o : (o + d + PORTFOLIO.length) % PORTFOLIO.length)),
    [],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") move(1);
      if (e.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, move]);

  return (
    <section id="work" className="relative scroll-mt-24 border-y border-line bg-[#100E0C] py-20 sm:py-28">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionHead
          eyebrow="Selected work"
          title={
            <>
              The look, on the day —<br /> and under the lens
            </>
          }
          lede="Bridal mornings, editorial sets and commercial days. Tap any frame to see it larger."
        />

        <div className="mt-14 columns-2 gap-4 [column-fill:_balance] lg:columns-3">
          {PORTFOLIO.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => {
                setOpen(i);
                track("portfolio_view", p.alt);
              }}
              className="group relative mb-4 block w-full break-inside-avoid overflow-hidden rounded-xl border border-line focus-visible:border-gold"
              aria-label={`Open image: ${p.alt}`}
            >
              <Img
                src={p.src}
                alt={p.alt}
                className={`w-full object-cover transition-all duration-[1.1s] ease-out group-hover:scale-[1.05] ${
                  p.tall ? "aspect-[3/4]" : "aspect-[4/3]"
                }`}
              />
              <span className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute bottom-3 left-3 right-3 translate-y-2 text-left text-[0.72rem] leading-snug text-ivory opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                {p.alt}
              </span>
            </button>
          ))}
        </div>
      </div>

      {open !== null && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-espresso/95 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={PORTFOLIO[open].alt}
          onClick={() => setOpen(null)}
        >
          <button
            type="button"
            onClick={() => setOpen(null)}
            aria-label="Close"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-line text-ivory transition-colors hover:border-gold hover:text-gold"
          >
            <IconClose className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              move(-1);
            }}
            aria-label="Previous image"
            className="absolute left-3 flex h-11 w-11 items-center justify-center rounded-full border border-line text-ivory transition-colors hover:border-gold hover:text-gold sm:left-8"
          >
            <IconArrow className="h-5 w-5 rotate-180" />
          </button>
          <figure className="pop-in max-h-[86vh] max-w-[min(92vw,900px)]" onClick={(e) => e.stopPropagation()}>
            <Img
              src={PORTFOLIO[open].src}
              alt={PORTFOLIO[open].alt}
              eager
              className="max-h-[76vh] w-auto rounded-xl border border-line object-contain"
            />
            <figcaption className="mt-3 text-center text-[0.78rem] text-muted">
              {PORTFOLIO[open].alt} · {open + 1} / {PORTFOLIO.length}
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              move(1);
            }}
            aria-label="Next image"
            className="absolute right-3 flex h-11 w-11 items-center justify-center rounded-full border border-line text-ivory transition-colors hover:border-gold hover:text-gold sm:right-8"
          >
            <IconArrow className="h-5 w-5" />
          </button>
        </div>
      )}
    </section>
  );
}

/* ============================ SHARED SMALL BITS =========================== */
export function InlineCTA({ label, sub }: { label: string; sub: string }) {
  return (
    <div className="mx-auto flex max-w-[1140px] flex-col items-center gap-5 rounded-2xl border border-gold/30 bg-gradient-to-r from-surface2 via-surface to-surface2 px-6 py-9 text-center sm:flex-row sm:justify-between sm:text-left">
      <div>
        <p className="font-display text-[1.7rem] leading-tight text-ivory">{label}</p>
        <p className="mt-1.5 text-[0.9rem] text-muted">{sub}</p>
      </div>
      <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
        <GhostButton
          as="a"
          href={`tel:${BIZ.phoneTel}`}
          onClick={() => track("click_call", "inline-cta")}
        >
          {BIZ.phoneDisplay}
        </GhostButton>
        <button
          type="button"
          onClick={() => {
            track("cta_check_date", "inline-cta");
            scrollToId("date-check");
          }}
          className="rounded-full bg-gradient-to-r from-golddeep via-gold to-golddeep px-6 py-3.5 text-[0.78rem] font-medium uppercase tracking-[0.16em] text-espresso transition-shadow hover:shadow-[0_10px_34px_-10px_rgba(200,168,106,.8)]"
        >
          Check my date
        </button>
      </div>
    </div>
  );
}