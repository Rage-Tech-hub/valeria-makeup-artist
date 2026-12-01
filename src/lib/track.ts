/* Lightweight analytics layer: pushes to window.dataLayer (GTM-compatible),
   logs to console, and keeps an in-memory feed the strategy drawer renders live. */

export type TrackedEvent = { id: number; name: string; label?: string; at: number };

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

let seq = 0;
const feed: TrackedEvent[] = [];
const subs = new Set<(e: TrackedEvent[]) => void>();

export function track(name: string, label?: string) {
  const evt: TrackedEvent = { id: ++seq, name, label, at: Date.now() };
  feed.unshift(evt);
  if (feed.length > 40) feed.pop();
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: name, label: label ?? null, ts: evt.at });
  console.info("[track]", name, label ?? "");
  subs.forEach((f) => f([...feed]));
}

export function subscribeEvents(fn: (e: TrackedEvent[]) => void) {
  subs.add(fn);
  fn([...feed]);
  return () => void subs.delete(fn);
}

export const waLink = (number: string, text: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

/* Scroll-depth milestones, fired once each */
export function initScrollDepth() {
  const hit = new Set<number>();
  const onScroll = () => {
    const h = document.documentElement;
    const pct = Math.round(((h.scrollTop + h.clientHeight) / h.scrollHeight) * 100);
    [25, 50, 75, 100].forEach((m) => {
      if (pct >= m && !hit.has(m)) {
        hit.add(m);
        track("scroll_depth", `${m}%`);
      }
    });
    if (hit.size === 4) window.removeEventListener("scroll", onScroll);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => window.removeEventListener("scroll", onScroll);
}