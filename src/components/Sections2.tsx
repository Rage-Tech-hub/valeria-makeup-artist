import { AREAS, BIZ, FAQS, PORTRAIT, STEPS, VERIFIED_PROMISES } from "../data";
import { track, waLink } from "../lib/track";
import { scrollToId } from "./Nav";
import EnquiryForm from "./EnquiryForm";
import {
  GhostButton,
  GoldButton,
  IconArrow,
  IconCheck,
  IconClock,
  IconInstagram,
  IconPhone,
  IconPin,
  IconShield,
  IconWhatsApp,
  Img,
  Monogram,
  Reveal,
  SectionHead,
} from "./ui";

/* ================================= WHY ME ================================= */
export function WhyMe() {
  return (
    <section className="bg-paper py-20 text-ink sm:py-28">
      <div className="mx-auto grid max-w-[1140px] items-start gap-12 px-4 sm:px-6 lg:grid-cols-[.85fr_1.15fr]">
        <Reveal className="lg:sticky lg:top-28">
          <div className="relative">
            <div className="absolute -inset-2.5 rounded-t-[160px] rounded-b-xl border border-golddeep/30" />
            <div className="relative overflow-hidden rounded-t-[150px] rounded-b-lg border border-paperline bg-white">
              <Img
                src={PORTRAIT}
                alt="Valeria Peslyak, professional makeup artist based in London"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="mt-5 rounded-xl border border-paperline bg-white p-5">
              <p className="font-display text-[1.35rem] leading-snug text-ink">
                “The best compliment I get is that you can’t see my work — only the person wearing it.”
              </p>
              <p className="mt-3 text-[0.66rem] uppercase tracking-[0.22em] text-golddeep">
                Valeria Peslyak · London
              </p>
            </div>
          </div>
        </Reveal>

        <div>
          <SectionHead
            dark
            align="left"
            eyebrow="Why work with me"
            title={
              <>
                Qualified, insured, and
                <br />
                properly invested in your day
              </>
            }
            lede="The credentials below are the easy part to promise. What you are really booking is someone who takes your day as seriously as you do — who turns up early, works calmly, and treats your photographs as if they were her own."
          />

          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {VERIFIED_PROMISES.map((p, i) => (
              <Reveal key={p.t} delay={i * 70}>
                <div className="group flex h-full gap-3.5 rounded-xl border border-paperline bg-white p-5 transition-all duration-400 hover:-translate-y-1 hover:border-golddeep/40">
                  <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-golddeep/30 text-golddeep transition-colors duration-400 group-hover:bg-golddeep group-hover:text-paper">
                    <IconCheck className="h-3.5 w-3.5" />
                  </span>
                  <span>
                    <span className="block text-[0.95rem] leading-snug text-ink">{p.t}</span>
                    <span className="mt-1 block text-[0.78rem] leading-relaxed text-inkmuted">{p.s}</span>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={140}>
            <div className="mt-8 flex items-start gap-3 rounded-xl border border-golddeep/25 bg-golddeep/[0.06] p-5">
              <IconShield className="mt-0.5 h-5 w-5 shrink-0 text-golddeep" />
              <p className="text-[0.9rem] leading-relaxed text-inkmuted">
                Discreet and professional — comfortable with private clients, public figures and closed sets, and happy
                to sign an NDA where a production needs one.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* =============================== HOW IT WORKS ============================= */
export function Steps() {
  return (
    <section id="how" className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,rgba(138,106,56,.18),transparent_60%)]" />
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        <SectionHead
          eyebrow="How it works"
          title="Three steps, from first message to last dance"
          lede="No forms in triplicate, no studio, no booker. Just a conversation, a trial, and a calm morning."
        />

        <div className="relative mt-16 grid gap-8 md:grid-cols-3">
          <div className="pointer-events-none absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent md:block" />
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 130}>
              <div className="relative text-center md:text-left">
                <div className="mx-auto flex h-[74px] w-[74px] items-center justify-center rounded-full border border-gold/40 bg-espresso font-display text-[1.9rem] text-gold md:mx-0">
                  {s.n}
                </div>
                <h3 className="mt-6 font-display text-[1.8rem] leading-tight text-ivory">{s.t}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{s.c}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <div className="mt-14 flex justify-center">
            <GoldButton
              onClick={() => {
                track("cta_check_date", "steps");
                scrollToId("date-check");
              }}
            >
              Start with step one <IconArrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </GoldButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* =============================== SOCIAL PROOF ============================= */
export function Proof() {
  return (
    <section className="border-y border-line bg-[#100E0C] py-20 sm:py-28">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        <SectionHead
          eyebrow="Social proof"
          title="What brides say — and where it will appear"
          lede="No fake testimonials here. There is no public review profile for this business yet, so the spaces below are honest placeholders. Real, attributed reviews drop straight in."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <Reveal key={n} delay={n * 90}>
              <div className="flex h-full flex-col rounded-2xl border border-dashed border-gold/40 bg-surface/50 p-6">
                <div className="flex gap-1" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg key={i} viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-gold/35" strokeWidth="1.2">
                      <path d="m12 3.6 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.8l5.9-.9L12 3.6Z" />
                    </svg>
                  ))}
                </div>
                <p className="mt-4 flex-1 font-display text-[1.3rem] leading-snug text-muted">
                  [ Real review goes here — quoted exactly as it appears in public, with the reviewer’s name and the
                  platform. ]
                </p>
                <p className="mt-5 border-t border-line pt-4 text-[0.62rem] uppercase tracking-[0.2em] text-amber">
                  Placeholder {n} of 3 — replace before launch
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1.1fr_.9fr]">
          <Reveal>
            <a
              href={BIZ.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("click_instagram", "proof")}
              className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-gradient-to-br from-surface2 to-surface p-7 transition-colors duration-500 hover:border-gold/50"
            >
              <div className="flex items-center gap-3">
                <IconInstagram className="h-6 w-6 text-gold" />
                <div>
                  <p className="font-display text-[1.6rem] leading-none text-ivory">@{BIZ.instagram}</p>
                  <p className="mt-1 text-[0.78rem] text-muted">The latest looks, and what set actually looks like.</p>
                </div>
                <IconArrow className="ml-auto h-5 w-5 text-gold transition-transform duration-500 group-hover:translate-x-1.5" />
              </div>
              <div className="mt-6 grid grid-cols-4 gap-2">
                {[2, 3, 5, 8].map((idx) => (
                  <Img
                    key={idx}
                    src={PORTFOLIO_THUMBS[idx]}
                    alt="Recent makeup work by Valeria, London"
                    className="aspect-square w-full rounded-md border border-line object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ))}
              </div>
            </a>
          </Reveal>

          <Reveal delay={110}>
            <div className="flex h-full flex-col justify-center rounded-2xl border border-line bg-surface p-7">
              <p className="eyebrow">Verified today</p>
              <ul className="mt-4 space-y-3">
                {[
                  { i: <IconShield className="h-4 w-4" />, t: "Fully insured — public liability" },
                  { i: <IconCheck className="h-4 w-4" />, t: "Trained & qualified" },
                  { i: <IconClock className="h-4 w-4" />, t: "A personal reply, usually within 24 hours" },
                  { i: <IconPin className="h-4 w-4" />, t: "On location across London & just beyond" },
                ].map((x) => (
                  <li key={x.t} className="flex items-center gap-3 text-[0.9rem] text-ivory/90">
                    <span className="text-gold">{x.i}</span>
                    {x.t}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[0.75rem] leading-relaxed text-muted">
                Stated on makeup-artist-london.co.uk. Ratings, review counts and years in business are not published
                anywhere, so none are claimed here.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const PORTFOLIO_THUMBS: Record<number, string> = {
  2: "https://makeup-artist-london.co.uk/images/model-blue-garden.webp",
  3: "https://makeup-artist-london.co.uk/images/model-cream.webp",
  5: "https://makeup-artist-london.co.uk/images/model-blue-nature.jpeg",
  8: "https://makeup-artist-london.co.uk/images/model-beige.jpeg",
};

/* ============================== RISK REVERSAL ============================= */
export function Risk() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-golddeep via-[#a98a4f] to-golddeep py-16 text-espresso sm:py-20">
      <div className="grain pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto grid max-w-[1140px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="text-[0.62rem] uppercase tracking-[0.3em] text-espresso/70">So the risk sits with me</p>
          <h2 className="mt-4 font-display text-[clamp(2rem,4.6vw,3rem)] leading-[1.05] text-espresso">
            You should never have to guess what your face will look like on the day.
          </h2>
          <p className="mt-5 max-w-lg text-[1rem] leading-relaxed text-espresso/80">
            A trial comes before every wedding I take — so the look is agreed, photographed and settled long before the
            morning itself. Your date is held with a 20% deposit, and every enquiry gets a personal answer from me.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => {
                track("cta_check_date", "risk");
                scrollToId("date-check");
              }}
              className="rounded-full bg-espresso px-7 py-3.5 text-[0.78rem] font-medium uppercase tracking-[0.16em] text-ivory transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Check my date
            </button>
            <a
              href={`tel:${BIZ.phoneTel}`}
              onClick={() => track("click_call", "risk")}
              className="flex items-center justify-center gap-2 rounded-full border border-espresso/40 px-7 py-3.5 text-[0.78rem] uppercase tracking-[0.16em] text-espresso transition-colors hover:bg-espresso/10"
            >
              <IconPhone className="h-4 w-4" /> {BIZ.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="grid gap-3">
          {[
            { t: "A trial before every wedding", s: "Not an upsell. Standard on every bridal booking." },
            { t: "20% deposit secures the date", s: "Most brides book three to six months ahead." },
            { t: "Fully insured — public liability", s: "Venue-ready, and comfortable on closed sets." },
          ].map((r) => (
            <div key={r.t} className="rounded-xl border border-espresso/20 bg-espresso/[0.07] p-5">
              <p className="font-display text-[1.35rem] leading-snug text-espresso">{r.t}</p>
              <p className="mt-1 text-[0.85rem] text-espresso/75">{r.s}</p>
            </div>
          ))}
          <div className="rounded-xl border border-dashed border-espresso/45 bg-espresso/[0.04] p-5">
            <p className="flex items-center gap-2 text-[0.58rem] uppercase tracking-[0.2em] text-espresso/70">
              <span className="h-1.5 w-1.5 rounded-full bg-espresso/60" /> Draft — owner approval required
            </p>
            <p className="mt-2 font-display text-[1.35rem] leading-snug text-espresso">
              One written price, agreed before you pay
            </p>
            <p className="mt-1 text-[0.85rem] text-espresso/75">
              Travel, parking and congestion charge quoted up front for your postcode — no extras added later. Approve,
              edit or remove this promise before launch.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =================================== FAQ ================================== */
export function FAQ() {
  return (
    <section id="faq" className="scroll-mt-24 bg-paper py-20 text-ink sm:py-28">
      <div className="mx-auto max-w-[900px] px-4 sm:px-6">
        <SectionHead
          dark
          eyebrow="Straight answers"
          title="The questions brides actually ask"
          lede="Written from the objections that come up again and again in public bridal threads — and answered only with what can be stated honestly today."
        />

        <div className="mt-12 divide-y divide-paperline border-y border-paperline">
          {FAQS.map((f, i) => (
            <Reveal key={f.q} delay={Math.min(i * 55, 260)}>
              <details
                className="group"
                onToggle={(e) => {
                  if ((e.currentTarget as HTMLDetailsElement).open) track("faq_open", f.q);
                }}
              >
                <summary className="flex cursor-pointer list-none items-start gap-4 py-5 text-left [&::-webkit-details-marker]:hidden">
                  <span className="mt-1.5 text-[0.62rem] uppercase tracking-[0.16em] text-[#7A5C2E]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 font-display text-[1.45rem] leading-snug text-ink transition-colors group-hover:text-golddeep">
                    {f.q}
                  </span>
                  <span className="relative mt-2 h-4 w-4 shrink-0">
                    <span className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 bg-golddeep" />
                    <span className="absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-golddeep transition-transform duration-300 group-open:rotate-90 group-open:opacity-0" />
                  </span>
                </summary>
                <div className="pb-6 pl-10 pr-6">
                  <p className="text-[0.96rem] leading-relaxed text-inkmuted">{f.a}</p>
                  <p className="mt-3 inline-block rounded-full bg-paperline/70 px-3 py-1 text-[0.6rem] uppercase tracking-[0.16em] text-inkmuted">
                    {f.tag}
                  </p>
                </div>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================ FINAL CTA =============================== */
export function FinalCTA() {
  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[46vw] w-[76vw] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(138,106,56,.28),transparent_62%)]" />
      </div>
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        <SectionHead
          eyebrow="Tell me about the day"
          title={
            <>
              Send the date. I’ll tell you
              <br />
              <span className="text-gold">if I’m free — and what it costs.</span>
            </>
          }
          lede="Every enquiry comes straight to me, and so does the reply. Usually within 24 hours, never an auto-responder."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.05fr_.95fr]">
          <Reveal>
            <EnquiryForm id="form-bottom" variant="full" />
          </Reveal>

          <Reveal delay={110}>
            <div className="flex h-full flex-col gap-5">
              <div className="rounded-2xl border border-line bg-surface p-7">
                <p className="eyebrow">Prefer to talk?</p>
                <div className="mt-4 space-y-3">
                  <a
                    href={`tel:${BIZ.phoneTel}`}
                    onClick={() => track("click_call", "final")}
                    className="flex items-center gap-3 text-[1.15rem] text-ivory transition-colors hover:text-gold"
                  >
                    <IconPhone className="h-5 w-5 text-gold" /> {BIZ.phoneDisplay}
                  </a>
                  <a
                    href={waLink(BIZ.whatsapp, "Hello Valeria — I'd like to check a date.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track("click_whatsapp", "final")}
                    className="flex items-center gap-3 text-[1rem] text-ivory transition-colors hover:text-gold"
                  >
                    <IconWhatsApp className="h-5 w-5 text-gold" /> Message me on WhatsApp
                  </a>
                  <a
                    href={BIZ.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track("click_instagram", "final")}
                    className="flex items-center gap-3 text-[1rem] text-ivory transition-colors hover:text-gold"
                  >
                    <IconInstagram className="h-5 w-5 text-gold" /> @{BIZ.instagram}
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-line bg-surface p-7">
                <p className="eyebrow">Where and when</p>
                <p className="mt-4 flex items-start gap-3 text-[0.95rem] leading-relaxed text-muted">
                  <IconPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>
                    <span className="text-ivory">On location across {BIZ.locality}</span> — your home, hotel suite or
                    venue, and just beyond.
                  </span>
                </p>
                <p className="mt-3 flex items-start gap-3 text-[0.95rem] leading-relaxed text-muted">
                  <IconClock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>
                    <span className="text-ivory">{BIZ.hours}</span> — enquiries answered daily. Opening hours are not
                    published; early wedding-morning starts are the norm.
                  </span>
                </p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {AREAS.map((a) => (
                    <span
                      key={a}
                      className="rounded-full border border-line px-3 py-1 text-[0.68rem] tracking-wide text-muted transition-colors hover:border-gold/50 hover:text-gold"
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ================================= FOOTER ================================= */
export function Footer({ onStrategy }: { onStrategy: () => void }) {
  return (
    <footer className="border-t border-line bg-[#100E0C] pb-28 pt-14 md:pb-14">
      <div className="mx-auto max-w-[1140px] px-4 sm:px-6">
        <div className="flex flex-col gap-10 sm:flex-row sm:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-3">
              <Monogram size={40} />
              <span>
                <span className="block font-display text-[1.25rem] text-ivory">Valeria</span>
                <span className="block text-[0.55rem] uppercase tracking-[0.3em] text-gold">
                  Makeup Artist · London
                </span>
              </span>
            </div>
            <p className="mt-5 text-[0.88rem] leading-relaxed text-muted">
              Makeup for the day that matters — bridal, occasion, editorial and commercial, brought to you across
              London. Skin that lasts the day and reads on camera.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <p className="eyebrow">Contact</p>
              <address className="mt-4 space-y-2 not-italic text-[0.9rem] text-muted">
                <a
                  href={`tel:${BIZ.phoneTel}`}
                  onClick={() => track("click_call", "footer")}
                  className="block transition-colors hover:text-gold"
                >
                  {BIZ.phoneDisplay}
                </a>
                <a
                  href={BIZ.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block transition-colors hover:text-gold"
                >
                  @{BIZ.instagram}
                </a>
                <span className="block">{BIZ.locality}, United Kingdom</span>
                <span className="block">{BIZ.hours}</span>
              </address>
            </div>
            <div>
              <p className="eyebrow">More</p>
              <ul className="mt-4 space-y-2 text-[0.9rem] text-muted">
                {[
                  ["Full service list", "https://makeup-artist-london.co.uk/services/"],
                  ["About Valeria", "https://makeup-artist-london.co.uk/about/"],
                  ["Hairstyling", "https://makeup-artist-london.co.uk/hairstyling/"],
                  ["Privacy & terms", "https://makeup-artist-london.co.uk/legal/"],
                ].map(([t, u]) => (
                  <li key={t}>
                    <a href={u} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold">
                      {t}
                    </a>
                  </li>
                ))}
                <li>
                  <button type="button" onClick={onStrategy} className="transition-colors hover:text-gold">
                    Strategy brief & audit
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-[0.74rem] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Valeria Peslyak · Valeria — Makeup Artist London. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>Landing page build · conversion draft</span>
            <GhostButton
              as="a"
              href={`tel:${BIZ.phoneTel}`}
              onClick={() => track("click_call", "footer-cta")}
              className="px-4! py-2! text-[0.62rem]!"
            >
              <IconPhone className="h-3.5 w-3.5 text-gold" /> Call now
            </GhostButton>
          </div>
        </div>
      </div>
    </footer>
  );
}