import { useEffect, useRef, useState, type ReactNode } from "react";

const MARQUEE_TEXT =
  "15 व्यावहारिक धडे ✦ अस्सल गावरान जाती ✦ संपूर्ण लसीकरण वेळापत्रक ✦ 100 पिल्लांचे नफा गणित ✦ फक्त ₹99 ✦";

export function MarqueeStrip() {
  return (
    <section
      aria-label="ई-बुक मुख्य वैशिष्ट्ये"
      className="marquee-wrap overflow-hidden border-y-2 border-[#F59E0B]/70 bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#D97706] py-3.5 text-[#133322] shadow-md"
    >
      <div className="marquee-track items-center gap-8 text-sm font-extrabold tracking-wide sm:text-base">
        <span className="shrink-0 whitespace-nowrap px-4">{MARQUEE_TEXT}</span>
        <span aria-hidden="true" className="shrink-0 whitespace-nowrap px-4">
          {MARQUEE_TEXT}
        </span>
        <span aria-hidden="true" className="shrink-0 whitespace-nowrap px-4">
          {MARQUEE_TEXT}
        </span>
        <span aria-hidden="true" className="shrink-0 whitespace-nowrap px-4">
          {MARQUEE_TEXT}
        </span>
      </div>
    </section>
  );
}

export function Reveal({
  children,
  delayMs = 0,
  className = "",
}: {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [hiddenPending, setHiddenPending] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;

    const rect = el.getBoundingClientRect();
    // Already in viewport -> gently transition in right away, otherwise reveal smoothly on scroll
    if (rect.top <= window.innerHeight * 0.95) {
      return;
    }

    setHiddenPending(true);
    setVisible(false);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -24px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const revealClass = hiddenPending
    ? visible
      ? "reveal-ready reveal-visible"
      : "reveal-ready"
    : "";

  return (
    <div
      ref={ref}
      style={hiddenPending && delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={`${revealClass} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
