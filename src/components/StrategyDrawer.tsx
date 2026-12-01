import { useEffect, useState } from "react";
import { AB_TESTS, BENCHMARKS, BIZ, CHECKLIST, COMPETITORS, MARKET, TRACKING } from "../data";
import { subscribeEvents, track, type TrackedEvent } from "../lib/track";
import { IconClose, IconDoc, IconExternal } from "./ui";

const TABS = ["Brief", "Pre-launch", "A/B tests", "Tracking"] as const;
type Tab = (typeof TABS)[number];

const V = (p: { children?: React.ReactNode }) => (
  <span className="rounded bg-sage/15 px-1.5 py-0.5 text-[0.6rem] uppercase tracking-wider text-sage">
    {p.children}
  </span>
);
const U = (p: { children?: React.ReactNode }) => (
  <span className="rounded bg-amber/15 px-1.5 py-0.5 text-[0.6rem] uppercase tracking-wider text-amber">
    {p.children}
  </span>
);
const I = (p: { children?: React.ReactNode }) => (
  <span className="rounded bg-dusk/15 px-1.5 py-0.5 text-[0.6rem] uppercase tracking-wider text-dusk">
    {p.children}
  </span>
);

function Row({ label, value, tag }: { label: string; value: React.ReactNode; tag: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[104px_1fr] gap-3 border-b border-line/70 py-2.5 text-[0.8rem]">
      <span className="text-muted">{label}</span>
      <span className="text-ivory/90">
        {value} <span className="ml-1 inline-block align-middle">{tag}</span>
      </span>
    </div>
  );
}

function H({ children }: { children: React.ReactNode }) {
  return <h4 className="mt-7 font-display text-[1.35rem] text-gold">{children}</h4>;
}

export default function StrategyDrawer({
  open,
  onOpen,
  onClose,
}: {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<Tab>("Brief");
  const [events, setEvents] = useState<TrackedEvent[]>([]);

  useEffect(() => subscribeEvents(setEvents), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const save = async () => {
    track("export_html", "single-file");
    try {
      const res = await fetch(window.location.href);
      const html = await res.text();
      const blob = new Blob([html], { type: "text/html" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "valeria-bridal-makeup-artist-london.html";
      a.click();
      URL.revokeObjectURL(a.href);
    } catch {
      const blob = new Blob([`<!doctype html>\n${document.documentElement.outerHTML}`], { type: "text/html" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "valeria-bridal-makeup-artist-london.html";
      a.click();
      URL.revokeObjectURL(a.href);
    }
  };

  return (
    <>
      {/* trigger */}
      <button
        type="button"
        onClick={() => {
          track("open_strategy", "drawer");
          onOpen();
        }}
        aria-label="Open the strategy brief and conversion audit"
        className={`fixed bottom-6 left-5 z-40 hidden items-center gap-2 rounded-full border border-line bg-surface/90 px-4 py-2.5 text-[0.66rem] uppercase tracking-[0.18em] text-muted backdrop-blur transition-all duration-300 hover:border-gold/60 hover:text-gold md:flex ${
          open ? "pointer-events-none opacity-0" : "opacity-100"
        }`}
      >
        <IconDoc className="h-4 w-4 text-gold" /> Strategy brief
      </button>

      {/* scrim */}
      <div
        onClick={onClose}
        aria-hidden={!open}
        className={`fixed inset-0 z-[60] bg-espresso/70 backdrop-blur-sm transition-opacity duration-400 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Strategy brief"
        className={`fixed right-0 top-0 z-[61] flex h-full w-full max-w-[560px] flex-col border-l border-line bg-surface shadow-[-30px_0_80px_-40px_#000] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
          open ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
      >
        <header className="flex items-center gap-3 border-b border-line px-5 py-4">
          <div>
            <p className="eyebrow">Deliverables 2–5</p>
            <p className="font-display text-[1.5rem] leading-tight text-ivory">Strategy brief & audit</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="ml-auto flex h-10 w-10 items-center justify-center rounded-full border border-line text-ivory transition-colors hover:border-gold hover:text-gold"
          >
            <IconClose className="h-5 w-5" />
          </button>
        </header>

        <nav className="flex gap-1 border-b border-line px-3 py-2" aria-label="Brief sections">
          {TABS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-full px-3.5 py-1.5 text-[0.68rem] uppercase tracking-[0.14em] transition-colors ${
                tab === t ? "bg-gold text-espresso" : "text-muted hover:text-ivory"
              }`}
            >
              {t}
            </button>
          ))}
        </nav>

        <div className="drawer-in flex-1 overflow-y-auto px-5 pb-24 pt-2 text-[0.86rem] leading-relaxed text-muted">
          {tab === "Brief" && (
            <>
              <H>Stage 1 — Business & brand audit</H>
              <div className="mt-3">
                <Row label="Sub-niche" value="Mobile bridal & editorial makeup artistry (on-location, one artist, by appointment)" tag={<V>Verified</V>} />
                <Row label="Sells" value="Bridal, special occasion, editorial & fashion, music video & commercial, lessons, hairstyling, masterclass, kit consultation" tag={<V>Verified</V>} />
                <Row label="Area" value="London + Mayfair, Kensington, Chelsea, Knightsbridge, Notting Hill, Hampstead, St John's Wood, Belgravia, Richmond, The City" tag={<V>Verified</V>} />
                <Row label="Contact" value={`${BIZ.phoneDisplay} (WhatsApp), Instagram @${BIZ.instagram}, on-site enquiry form`} tag={<V>Verified</V>} />
                <Row label="Hours" value="“By appointment” only — no opening hours published" tag={<U>Unknown</U>} />
                <Row label="Prices" value="None published on any page" tag={<U>Unknown</U>} />
                <Row label="Reviews" value="No Google Business Profile, Yelp or Trustpilot presence found; no rating on site" tag={<U>Unknown</U>} />
                <Row label="Logo" value="No image logo. The only mark is the SVG favicon monogram “V” (#C8A86A on #14110F) — reproduced in this page’s header" tag={<V>Verified</V>} />
                <Row label="Colours" value="#14110F, #1E1A17, #342E29, #F3EDE6, #A89C8E, #C8A86A · paper set #F6F1EA, #FFFFFF, #E3D9CC, #2B2724, #6F655B, #8A6A38 — read from the site’s own CSS custom properties" tag={<V>Verified</V>} />
                <Row label="Fonts" value="Cormorant Garamond (display) + Jost (body), served from Google Fonts" tag={<V>Verified</V>} />
                <Row label="Headline" value="“Makeup that holds from first light to last dance.”" tag={<V>Verified</V>} />
                <Row label="Positioning" value="A London MUA for brides and productions who wants makeup that lasts the day and reads on camera — premium, quiet, editorial" tag={<I>Inferred</I>} />
              </div>

              <p className="mt-5 font-display text-[1.1rem] text-ivory">Top 5 conversion problems, by revenue impact</p>
              <ol className="mt-2 space-y-2 pl-4">
                {[
                  "No published prices anywhere. Every audited competitor publishes numbers; price-shoppers bounce rather than enquire.",
                  "No reviews, no rating, no Google Business Profile — zero third-party proof and no map-pack visibility for “makeup artist London”.",
                  "Seven-field enquiry form plus consent on mobile. That is roughly double the fields this page asks for.",
                  "No click-to-call in the hero: the number sits in the footer and contact panel, below several screens of scroll.",
                  "Beautiful, atmospheric copy that leads with craft (“holds from first light”) rather than the buyer’s decision — date availability and price.",
                ].map((x, i) => (
                  <li key={i} className="list-decimal text-[0.83rem]">
                    {x}
                  </li>
                ))}
              </ol>

              <H>Stage 2 — Competitors</H>
              <p className="mt-2 text-[0.8rem]">
                Chosen from “bridal makeup artist London” and “makeup artist London prices” results: five direct,
                London-serving bridal MUAs that publish pricing, so the market’s price and promise language is visible.
              </p>
              <div className="mt-3 space-y-2.5">
                {COMPETITORS.map((c) => (
                  <div key={c.name} className="rounded-xl border border-line bg-espresso/60 p-4">
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="flex items-center gap-1.5 font-display text-[1.15rem] text-ivory hover:text-gold"
                    >
                      {c.name} <IconExternal className="h-3.5 w-3.5" />
                    </a>
                    <p className="mt-1.5 text-[0.8rem] text-ivory/80">{c.price}</p>
                    <p className="mt-1 text-[0.78rem]">CTA: {c.cta} · {c.note}</p>
                  </div>
                ))}
              </div>

              <p className="mt-5 font-display text-[1.1rem] text-ivory">Market facts</p>
              <ul className="mt-2 space-y-1.5">
                {MARKET.map((m) => (
                  <li key={m} className="flex gap-2 text-[0.82rem]">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                    {m}
                  </li>
                ))}
              </ul>

              <p className="mt-5 font-display text-[1.1rem] text-ivory">What the market complains about</p>
              <p className="mt-1.5 text-[0.82rem]">
                Mined from public bridal threads (linked on the page): makeup too heavy and “not me”; trials rushed or
                cut short, then charged again; surprise travel, mileage, surcharge and lash extras; artists who default
                to one look regardless of the face. What brides praise, in their words: skin that looks like skin, an
                artist who listens and adjusts, calm timing on the morning, and a look that survives the photographs.
              </p>

              <H>Stage 3 — Positioning</H>
              <p className="mt-2 text-[0.83rem]">
                <span className="text-ivory">Weaknesses, bluntly:</span> no price, no proof, no map presence, no
                response-time promise visible above the fold, and a brand story that sells craft to people who are
                buying certainty.
              </p>
              <p className="mt-3 text-[0.83rem]">
                <span className="text-ivory">Unclaimed positions:</span> (1) a guaranteed personal reply inside 24
                hours — no competitor promises a response time; (2) one all-in written price including travel, parking
                and the congestion charge — competitors publish mileage and London surcharges as extras; (3) a trial
                before <em>every</em> wedding stated as a rule, not an option.
              </p>
              <div className="mt-4 rounded-xl border border-gold/40 bg-gold/[0.07] p-4">
                <p className="text-[0.6rem] uppercase tracking-[0.2em] text-gold">Positioning statement</p>
                <p className="mt-2 font-display text-[1.25rem] leading-snug text-ivory">
                  The London makeup artist who answers you herself, settles your look at an unhurried trial, and quotes
                  one price before you pay a penny.
                </p>
                <p className="mt-3 text-[0.6rem] uppercase tracking-[0.2em] text-gold">Core offer</p>
                <p className="mt-1.5 text-[0.86rem] text-ivory/90">
                  “Check your date — a personal reply within 24 hours, a written all-in price, and a trial before every
                  wedding.”
                </p>
                <p className="mt-3 text-[0.75rem]">
                  <span className="text-ivory">Primary conversion:</span> date-check form submit (3 fields).
                  <br />
                  <span className="text-ivory">Secondary:</span> WhatsApp / click-to-call.
                </p>
              </div>

              <H>Why this page should outperform the current one</H>
              <ul className="mt-2 space-y-2">
                {[
                  "It answers the two questions that decide a bridal enquiry — “are you free?” and “what will it cost?” — in the first screen, instead of the eighth.",
                  "It cuts the form from seven fields to three, and moves the phone number into the hero, the nav and a sticky mobile bar.",
                  "It converts the market’s real complaints into a reason to choose her, with public sources a sceptical bride can check.",
                  "It replaces “price on enquiry” silence with a stated response time and a written-price promise — the two things no audited competitor offers.",
                  "It carries LocalBusiness schema, a “[service] in [city]” title, semantic headings and lazy-loaded images, so paid and organic traffic both land on a faster, clearer page.",
                ].map((x, i) => (
                  <li key={i} className="flex gap-2 text-[0.83rem]">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold" />
                    {x}
                  </li>
                ))}
              </ul>
            </>
          )}

          {tab === "Pre-launch" && (
            <>
              <H>Placeholders the owner must replace</H>
              <p className="mt-2 text-[0.8rem]">Nothing below is invented on the page — each item is either marked as a placeholder or omitted entirely.</p>
              <div className="mt-4 space-y-2.5">
                {CHECKLIST.map((c) => (
                  <label key={c.i} className="flex cursor-pointer gap-3 rounded-xl border border-line bg-espresso/60 p-4 transition-colors hover:border-gold/40">
                    <input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-[#C8A86A]" />
                    <span>
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="text-[0.92rem] text-ivory">{c.i}</span>
                        <span
                          className={`rounded px-1.5 py-0.5 text-[0.56rem] uppercase tracking-wider ${
                            c.s === "high"
                              ? "bg-terracotta/15 text-terracotta"
                              : c.s === "med"
                                ? "bg-amber/15 text-amber"
                                : "bg-dusk/15 text-dusk"
                          }`}
                        >
                          {c.s === "high" ? "Blocks launch" : c.s === "med" ? "Needed soon" : "Nice to have"}
                        </span>
                      </span>
                      <span className="mt-1 block text-[0.8rem]">{c.d}</span>
                    </span>
                  </label>
                ))}
              </div>
              <button
                type="button"
                onClick={save}
                className="mt-6 w-full rounded-full bg-gradient-to-r from-golddeep via-gold to-golddeep py-3 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-espresso"
              >
                Download this page as a single .html file
              </button>
            </>
          )}

          {tab === "A/B tests" && (
            <>
              <H>Three tests, ranked by expected impact</H>
              <div className="mt-3 space-y-3">
                {AB_TESTS.map((t) => (
                  <div key={t.rank} className="rounded-xl border border-line bg-espresso/60 p-4">
                    <p className="flex items-center gap-2 text-[0.6rem] uppercase tracking-[0.2em] text-gold">
                      Test {t.rank} · measure {t.m}
                    </p>
                    <p className="mt-1.5 font-display text-[1.25rem] text-ivory">{t.t}</p>
                    <div className="mt-3 grid gap-2 sm:grid-cols-2">
                      <div className="rounded-lg border border-line p-3">
                        <p className="text-[0.58rem] uppercase tracking-[0.18em] text-muted">A · control</p>
                        <p className="mt-1 text-[0.85rem] text-ivory/90">{t.a}</p>
                      </div>
                      <div className="rounded-lg border border-gold/40 bg-gold/[0.06] p-3">
                        <p className="text-[0.58rem] uppercase tracking-[0.18em] text-gold">B · variant</p>
                        <p className="mt-1 text-[0.85rem] text-ivory/90">{t.b}</p>
                      </div>
                    </div>
                    <p className="mt-3 text-[0.8rem]">{t.why}</p>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === "Tracking" && (
            <>
              <H>Events to measure</H>
              <p className="mt-2 text-[0.8rem]">
                Every event below is already firing on this page into <code className="text-gold">window.dataLayer</code>{" "}
                (GTM-ready) — open the console or watch the live feed under this list.
              </p>
              <div className="mt-3 overflow-hidden rounded-xl border border-line">
                {TRACKING.map((t) => (
                  <div key={t.e} className="grid grid-cols-[130px_1fr] gap-3 border-b border-line/70 bg-espresso/50 px-3.5 py-2.5 text-[0.78rem] last:border-0">
                    <code className="text-gold">{t.e}</code>
                    <span>
                      {t.d}
                      <span className="block text-[0.7rem] text-muted">{t.t}</span>
                    </span>
                  </div>
                ))}
              </div>

              <H>Benchmarks</H>
              <div className="mt-3 space-y-2">
                {BENCHMARKS.map((b) => (
                  <div key={b.k} className="rounded-xl border border-line bg-espresso/60 p-4">
                    <p className="flex items-baseline justify-between gap-3">
                      <span className="text-[0.85rem] text-ivory">{b.k}</span>
                      <span className="font-display text-[1.3rem] text-gold">{b.v}</span>
                    </p>
                    <p className="mt-1 text-[0.72rem]">{b.s}</p>
                  </div>
                ))}
              </div>

              <H>Live event feed</H>
              <div className="mt-3 max-h-64 overflow-y-auto rounded-xl border border-line bg-espresso/70 p-3">
                {events.length === 0 ? (
                  <p className="text-[0.78rem]">Interact with the page — events appear here in real time.</p>
                ) : (
                  events.map((e) => (
                    <div key={e.id} className="flex items-baseline gap-2 border-b border-line/50 py-1.5 text-[0.75rem] last:border-0">
                      <span className="text-muted">
                        {new Date(e.at).toLocaleTimeString("en-GB", { hour12: false })}
                      </span>
                      <code className="text-gold">{e.name}</code>
                      <span className="truncate text-muted">{e.label}</span>
                    </div>
                  ))
                )}
              </div>
            </>
          )}
        </div>
      </aside>
    </>
  );
}