import React, { useEffect, useRef, useState } from "react";
import { BIZ, OCCASIONS } from "../data";
import { track, waLink } from "../lib/track";
import { GoldButton, IconArrow, IconCheck, IconWhatsApp } from "./ui";

type Props = { variant?: "compact" | "full"; id?: string };

const field =
  "w-full rounded-xl border border-line bg-espresso/70 px-4 py-3.5 text-[0.95rem] text-ivory placeholder:text-muted/85 " +
  "transition-colors duration-200 focus:border-gold focus:bg-espresso focus:outline-none";

const labelCls = "mb-1.5 block text-[0.62rem] uppercase tracking-[0.22em] text-muted";

export default function EnquiryForm({ variant = "full", id }: Props) {
  const compact = variant === "compact";
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [date, setDate] = useState("");
  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const started = useRef(false);

  const onStart = () => {
    if (started.current) return;
    started.current = true;
    track("form_start", variant);
  };

  /* Service cards prefill the occasion, then scroll the visitor here. */
  useEffect(() => {
    const map: Record<string, string> = {
      "Bridal & Wedding": OCCASIONS[0],
      "Special Occasions": OCCASIONS[1],
      "Editorial & Fashion": OCCASIONS[2],
      "Music Videos & Commercials": OCCASIONS[2],
      "Makeup Lessons": OCCASIONS[3],
      Hairstyling: OCCASIONS[4],
    };
    const onPrefill = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      setOccasion(map[detail] ?? OCCASIONS[5]);
      setSent(false);
    };
    window.addEventListener("prefill-occasion", onPrefill);
    return () => window.removeEventListener("prefill-occasion", onPrefill);
  }, []);

  const composed = `Hello Valeria — I'd like to check my date.%0A%0AName: ${name}%0ADate: ${
    date || "not fixed yet"
  }%0AOccasion: ${occasion}%0ABest contact: ${contact}`;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!compact && name.trim().length < 2) next.name = "Please tell me your name.";
    const c = contact.trim();
    const okContact = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c) || c.replace(/[^\d]/g, "").length >= 9;
    if (!okContact) next.contact = "Add a mobile number or an email so I can reply.";
    if (!date.trim()) next.date = "Roughly when is it? “June 2027” is fine.";
    setErrors(next);
    if (Object.keys(next).length) return;
    track("form_submit", `${variant} · ${occasion}`);
    setSent(true);
  };

  if (sent) {
    return (
      <div
        className="pop-in rounded-2xl border border-gold/40 bg-gradient-to-br from-surface2 to-surface p-7 text-center sm:p-9"
        role="status"
        aria-live="polite"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/50 bg-gold/10">
          <IconCheck className="h-6 w-6 text-gold" />
        </div>
        <h3 className="mt-5 text-[1.9rem] leading-tight text-ivory">Your date is with me</h3>
        <p className="mx-auto mt-3 max-w-md text-[0.95rem] leading-relaxed text-muted">
          I read every enquiry myself, and the reply you get will be mine — usually within 24 hours, never an
          auto-responder. To reach me faster, send the same details straight to my WhatsApp.
        </p>
        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <GoldButton
            as="a"
            href={waLink(BIZ.whatsapp, decodeURIComponent(composed))}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("whatsapp_handoff", variant)}
          >
            <IconWhatsApp className="h-4 w-4" /> Send on WhatsApp
          </GoldButton>
          <button
            type="button"
            onClick={() => {
              setSent(false);
              started.current = false;
            }}
            className="text-[0.78rem] uppercase tracking-[0.18em] text-muted underline-offset-4 transition-colors hover:text-gold hover:underline"
          >
            Send another date
          </button>
        </div>
        <p className="mt-5 text-[0.7rem] leading-relaxed text-muted">
          Demo build: this form has no server attached yet. It hands the enquiry to WhatsApp. Point it at the live
          endpoint before launch.
        </p>
      </div>
    );
  }

  return (
    <form
      id={id}
      onSubmit={submit}
      noValidate
      className={`rounded-2xl border border-line bg-gradient-to-br from-surface2/90 to-surface/80 p-5 shadow-[0_24px_70px_-40px_rgba(0,0,0,.9)] backdrop-blur-sm sm:p-7 ${
        compact ? "" : ""
      }`}
    >
      <div className={compact ? "grid gap-3.5 sm:grid-cols-2" : "grid gap-4 sm:grid-cols-2"}>
        {!compact && (
          <div className="sm:col-span-1">
            <label className={labelCls} htmlFor={`${id}-name`}>
              Your name
            </label>
            <input
              id={`${id}-name`}
              className={field}
              value={name}
              autoComplete="name"
              placeholder="e.g. Amara"
              onFocus={onStart}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={!!errors.name}
            />
            {errors.name && <p className="mt-1.5 text-[0.72rem] text-terracotta">{errors.name}</p>}
          </div>
        )}

        <div>
          <label className={labelCls} htmlFor={`${id}-date`}>
            Your date
          </label>
          <input
            id={`${id}-date`}
            className={field}
            value={date}
            placeholder="14 Sept 2026 — or just the month"
            onFocus={onStart}
            onChange={(e) => setDate(e.target.value)}
            aria-invalid={!!errors.date}
          />
          {errors.date && <p className="mt-1.5 text-[0.72rem] text-terracotta">{errors.date}</p>}
        </div>

        <div>
          <label className={labelCls} htmlFor={`${id}-occasion`}>
            The occasion
          </label>
          <div className="relative">
            <select
              id={`${id}-occasion`}
              className={`${field} appearance-none pr-10`}
              value={occasion}
              onFocus={onStart}
              onChange={(e) => setOccasion(e.target.value)}
            >
              {OCCASIONS.map((o) => (
                <option key={o} value={o} className="bg-espresso text-ivory">
                  {o}
                </option>
              ))}
            </select>
            <svg
              className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        </div>

        <div className={compact ? "sm:col-span-2" : "sm:col-span-2"}>
          <label className={labelCls} htmlFor={`${id}-contact`}>
            Best number or email
          </label>
          <input
            id={`${id}-contact`}
            className={field}
            value={contact}
            autoComplete="tel email"
            placeholder="07… or you@email.com"
            onFocus={onStart}
            onChange={(e) => setContact(e.target.value)}
            aria-invalid={!!errors.contact}
          />
          {errors.contact && <p className="mt-1.5 text-[0.72rem] text-terracotta">{errors.contact}</p>}
        </div>
      </div>

      <GoldButton type="submit" className="mt-5 w-full">
        Check my date <IconArrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </GoldButton>

      <p className="mt-3.5 flex items-start gap-2 text-[0.72rem] leading-relaxed text-muted">
        <IconCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
        Three details, no essay. A personal reply from me, usually within 24 hours — and no auto-responder, ever.
      </p>
    </form>
  );
}