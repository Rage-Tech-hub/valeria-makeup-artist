import React, { useEffect, useRef, useState } from "react";

/* ------------------------------- ICONS (inline SVG) ---------------------- */
type IP = { className?: string };
const s = (p: React.SVGProps<SVGSVGElement>) => ({
  xmlns: "http://www.w3.org/2000/svg",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  ...p,
});

export const IconPhone = ({ className }: IP) => (
  <svg {...s({ className })}>
    <path d="M4 5c0-.6.4-1 1-1h2.6c.5 0 .9.3 1 .8l.8 3c.1.4 0 .8-.4 1L7.4 10a13 13 0 0 0 6.6 6.6l1.2-1.6c.2-.3.6-.5 1-.4l3 .8c.5.1.8.5.8 1V19c0 .6-.4 1-1 1h-1A15 15 0 0 1 4 6V5Z" />
  </svg>
);
export const IconWhatsApp = ({ className }: IP) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.48 1.34 5L2 22l5.2-1.36a9.9 9.9 0 0 0 4.84 1.24h.01c5.5 0 9.96-4.46 9.96-9.96S17.54 2 12.04 2Zm0 18.13a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.1.81.83-3.02-.2-.31a8.16 8.16 0 1 1 6.96 3.85Zm4.5-6.13c-.25-.13-1.46-.72-1.68-.8-.23-.08-.39-.13-.56.12-.16.25-.64.8-.79.97-.14.16-.29.19-.54.06a6.7 6.7 0 0 1-3.35-2.93c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.41-.56-.42h-.48c-.16 0-.43.06-.65.31-.23.25-.86.84-.86 2.05s.88 2.38 1 2.54c.13.16 1.74 2.65 4.2 3.72 1.57.68 2.18.73 2.96.62.48-.07 1.46-.6 1.66-1.18.21-.58.21-1.07.15-1.18-.06-.11-.23-.18-.48-.3Z" />
  </svg>
);
export const IconInstagram = ({ className }: IP) => (
  <svg {...s({ className })}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="3.6" />
    <circle cx="17.2" cy="6.8" r=".9" fill="currentColor" stroke="none" />
  </svg>
);
export const IconArrow = ({ className }: IP) => (
  <svg {...s({ className })}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const IconCheck = ({ className }: IP) => (
  <svg {...s({ className })}>
    <path d="m4.5 12.5 5 5 10-11" />
  </svg>
);
export const IconShield = ({ className }: IP) => (
  <svg {...s({ className })}>
    <path d="M12 3 5 6v5.5c0 4.3 2.9 8.2 7 9.5 4.1-1.3 7-5.2 7-9.5V6l-7-3Z" />
    <path d="m9 12 2 2 4-4.5" />
  </svg>
);
export const IconSpark = ({ className }: IP) => (
  <svg {...s({ className })}>
    <path d="M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7Z" />
  </svg>
);
export const IconClose = ({ className }: IP) => (
  <svg {...s({ className })}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
export const IconPin = ({ className }: IP) => (
  <svg {...s({ className })}>
    <path d="M12 21s7-5.3 7-11a7 7 0 1 0-14 0c0 5.7 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
);
export const IconClock = ({ className }: IP) => (
  <svg {...s({ className })}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5.2l3.2 2" />
  </svg>
);
export const IconDoc = ({ className }: IP) => (
  <svg {...s({ className })}>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
    <path d="M14 3v5h5M9 13h6M9 17h4" />
  </svg>
);
export const IconExternal = ({ className }: IP) => (
  <svg {...s({ className })}>
    <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
  </svg>
);

/* ------------------------------- MONOGRAM LOGO ---------------------------
   Reproduced from the live site's own favicon.svg (V in #C8A86A on #14110F). */
export const Monogram = ({ size = 40 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="shrink-0">
    <rect width="64" height="64" rx="13" fill="#14110F" />
    <rect x=".75" y=".75" width="62.5" height="62.5" rx="12.4" fill="none" stroke="#342E29" strokeWidth="1.5" />
    <text
      x="32"
      y="45"
      fontFamily="Cormorant Garamond, Georgia, serif"
      fontSize="42"
      fontWeight="500"
      fill="#C8A86A"
      textAnchor="middle"
    >
      V
    </text>
  </svg>
);

/* ------------------------------- REVEAL ON SCROLL ------------------------ */
export function Reveal({
  children,
  delay = 0,
  as: Tag = "div",
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  as?: React.ElementType;
  className?: string;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return setSeen(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref as never}
      className={`reveal ${seen ? "in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

/* ------------------------------- SECTION HEAD ---------------------------- */
export function SectionHead({
  eyebrow,
  title,
  lede,
  align = "center",
  dark = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede?: React.ReactNode;
  align?: "center" | "left";
  dark?: boolean;
}) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <Reveal>
        <p className={`eyebrow ${dark ? "eyebrow-ink" : ""}`}>{eyebrow}</p>
      </Reveal>
      <Reveal delay={80}>
        <h2
          className={`mt-4 text-[clamp(2rem,5.2vw,3.4rem)] leading-[1.06] tracking-[-0.01em] ${
            dark ? "text-ink" : "text-ivory"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {lede && (
        <Reveal delay={150}>
          <p className={`mt-5 text-[1.02rem] leading-relaxed ${dark ? "text-inkmuted" : "text-muted"}`}>{lede}</p>
        </Reveal>
      )}
      <Reveal delay={200}>
        <div className={`rule-gold mt-8 ${align === "center" ? "mx-auto" : ""} w-24`} />
      </Reveal>
    </div>
  );
}

/* ------------------------------- BUTTONS --------------------------------- */
export function GoldButton({
  children,
  as = "button",
  className = "",
  ...rest
}: {
  children: React.ReactNode;
  as?: "button" | "a";
  className?: string;
} & Record<string, unknown>) {
  const Tag = as as React.ElementType;
  return (
    <Tag
      {...rest}
      className={`group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full
        bg-gradient-to-r from-golddeep via-gold to-golddeep px-7 py-3.5 text-[0.82rem] font-medium uppercase
        tracking-[0.16em] text-espresso transition-all duration-300 hover:shadow-[0_10px_38px_-10px_rgba(200,168,106,.75)]
        active:scale-[0.98] ${className}`}
    >
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative flex items-center gap-2.5">{children}</span>
    </Tag>
  );
}

export function GhostButton({
  children,
  as = "button",
  className = "",
  ...rest
}: {
  children: React.ReactNode;
  as?: "button" | "a";
  className?: string;
} & Record<string, unknown>) {
  const Tag = as as React.ElementType;
  return (
    <Tag
      {...rest}
      className={`inline-flex items-center justify-center gap-2.5 rounded-full border border-line bg-surface/60 px-6 py-3.5
        text-[0.82rem] font-normal uppercase tracking-[0.16em] text-ivory backdrop-blur transition-all duration-300
        hover:border-gold/60 hover:bg-surface hover:text-gold active:scale-[0.98] ${className}`}
    >
      {children}
    </Tag>
  );
}

/* ------------------------------- IMAGE WITH FALLBACK --------------------- */
export function Img({
  src,
  alt,
  className = "",
  eager = false,
  ...rest
}: { src: string; alt: string; className?: string; eager?: boolean } & Record<string, unknown>) {
  const [failed, setFailed] = useState(false);
  if (failed)
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-surface2 via-surface to-espresso text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="px-4 text-[0.6rem] uppercase tracking-[0.25em] text-muted">
          Image placeholder
          <br />
          <span className="text-gold/70">{alt.slice(0, 46)}</span>
        </span>
      </div>
    );
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}