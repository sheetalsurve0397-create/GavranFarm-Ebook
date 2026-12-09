import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { CHAPTERS, VACCINES } from "../content/ebook";

type HeroFlipBookProps = {
  coverSrc: string;
  unlocked: boolean;
  onUnlockOrBuy: () => void;
};

type FlipAnim = {
  dir: "next" | "prev";
  leafPage: number;
  key: number;
};

const TOTAL_PAGES = 4;
const MARATHI_DIGITS = ["१", "२", "३", "४", "५", "६", "७", "८", "९", "१०", "११", "१२", "१३", "१४", "१५"];

function extractFirstChapterHighlights() {
  const ch1 = CHAPTERS[0];
  let intro =
    "महाराष्ट्रात अस्सल गावरान कोंबड्या आणि गावरान अंड्यांना वर्षभर मोठी मागणी असते. चविष्ट व पौष्टिक असल्याने शहरी व ग्रामीण भागात याला दुप्पट दर मिळतो.";
  let benefits = [
    "कमी भांडवलात १०० ते २०० पिल्लांपासून सुरक्षित सुरुवात शक्य.",
    "उत्तम रोगप्रतिकारक शक्तीमुळे मरतूक अत्यंत कमी राहते.",
    "घरगुती, अझोला व मुक्त संचार खाद्यामुळे उत्पादन खर्च ३०-४०% वाचतो.",
    "एका कोंबडीपासून वर्षाला सुमारे १५० ते १८० अंडी उत्पादन मिळते.",
  ];

  if (ch1) {
    const pBlock = ch1.blocks.find((b): b is { p: string } => "p" in b);
    if (pBlock) intro = pBlock.p;
    const ulBlock = ch1.blocks.find((b): b is { ul: string[] } => "ul" in b);
    if (ulBlock && ulBlock.ul.length > 0) {
      benefits = ulBlock.ul;
    }
  }

  return { intro, benefits };
}

export function HeroFlipBook({ coverSrc, unlocked, onUnlockOrBuy }: HeroFlipBookProps) {
  const [page, setPage] = useState(0);
  const [autoPlaying, setAutoPlaying] = useState(true);
  const [flipAnim, setFlipAnim] = useState<FlipAnim | null>(null);
  const timerRef = useRef<number | null>(null);
  const hasAutoOpenedRef = useRef(false);
  const animCounterRef = useRef(0);

  const { intro: ch1Intro, benefits: ch1Benefits } = extractFirstChapterHighlights();

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const triggerTurn = (targetPage: number, dir: "next" | "prev", leafPage: number) => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    animCounterRef.current += 1;
    setFlipAnim({ dir, leafPage, key: animCounterRef.current });
    setPage(targetPage);
    timerRef.current = window.setTimeout(() => {
      setFlipAnim(null);
      timerRef.current = null;
    }, 520);
  };

  useEffect(() => {
    if (!autoPlaying) return;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const delayMs = !hasAutoOpenedRef.current && page === 0 ? 1500 : 2800;
    const autoTimer = window.setTimeout(() => {
      hasAutoOpenedRef.current = true;
      if (page < TOTAL_PAGES - 1) {
        triggerTurn(page + 1, "next", page);
      } else {
        triggerTurn(0, "prev", 0);
      }
    }, delayMs);

    return () => {
      window.clearTimeout(autoTimer);
    };
  }, [autoPlaying, page]);

  const pauseAutoFlip = () => {
    hasAutoOpenedRef.current = true;
    setAutoPlaying(false);
  };

  const goNext = () => {
    pauseAutoFlip();
    if (page >= TOTAL_PAGES - 1) return;
    triggerTurn(page + 1, "next", page);
  };

  const goPrev = () => {
    pauseAutoFlip();
    if (page <= 0) return;
    triggerTurn(page - 1, "prev", page - 1);
  };

  const goToPage = (target: number) => {
    pauseAutoFlip();
    if (target === page || target < 0 || target >= TOTAL_PAGES) return;
    if (target > page) {
      triggerTurn(target, "next", page);
    } else {
      triggerTurn(target, "prev", target);
    }
  };

  const handleBookTap = () => {
    pauseAutoFlip();
    if (page < TOTAL_PAGES - 1) {
      triggerTurn(page + 1, "next", page);
    } else {
      triggerTurn(0, "prev", 0);
    }
  };

  const renderPageFace = (pageIdx: number, isLeaf = false) => {
    if (pageIdx === 0) {
      return (
        <div className="relative h-full w-full overflow-hidden rounded-xl bg-[#0E291B]">
          <img
            src={coverSrc}
            alt="Gavran Farm ई-बुक कव्हर"
            width={1024}
            height={1536}
            fetchPriority={isLeaf ? undefined : "high"}
            className="h-full w-full object-cover"
          />
          <div aria-hidden="true" className="flipbook-spine-sheen pointer-events-none absolute inset-0" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D2418]/90 via-[#0D2418]/45 to-transparent px-3.5 pb-3 pt-8 text-right">
            <span className="inline-flex items-center gap-1 rounded-md border border-[#F59E0B]/60 bg-[#133322]/90 px-2.5 py-1 text-[11px] font-bold text-[#F59E0B] shadow">
              कव्हरवर क्लिक करा • पान १/४ →
            </span>
          </div>
        </div>
      );
    }

    if (pageIdx === 1) {
      return (
        <div className="relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-[#E5D9C3] bg-[#FAF8F2] p-3.5 text-[#133322] sm:p-4">
          <div aria-hidden="true" className="flipbook-spine-sheen pointer-events-none absolute inset-0 opacity-45" />
          <div className="relative z-10 flex items-center justify-between border-b border-[#E5D9C3] pb-2">
            <span className="text-[11px] font-bold tracking-wide text-[#B45309]">अनुक्रमणिका • पान २ / ४</span>
            <span className="text-[10px] font-bold text-[#15803D]">१५ धडे</span>
          </div>
          <h2 className="relative z-10 mt-2 text-base font-extrabold text-[#133322] sm:text-lg">
            या पुस्तकात काय आहे?
          </h2>
          <ol className="relative z-10 mt-2 min-h-0 flex-1 space-y-1 overflow-y-auto pr-1 text-[11px] leading-snug sm:text-xs">
            {CHAPTERS.map((chapter, idx) => (
              <li key={chapter.title} className="flex items-start justify-between gap-1.5 border-b border-[#E5D9C3]/55 pb-0.5 last:border-b-0">
                <span className="flex min-w-0 items-start gap-1.5">
                  <span className="shrink-0 font-extrabold text-[#D97706]">{MARATHI_DIGITS[idx] ?? idx + 1}.</span>
                  <span className="min-w-0 font-semibold text-[#133322]">{chapter.title}</span>
                </span>
                {idx === 0 && (
                  <span className="shrink-0 rounded bg-[#15803D]/15 px-1.5 py-0.5 text-[9px] font-extrabold text-[#15803D]">
                    मोफत
                  </span>
                )}
              </li>
            ))}
          </ol>
          <div className="relative z-10 mt-2 flex items-center justify-between border-t border-[#E5D9C3] pt-1.5 text-[10px] font-semibold text-[#475569]">
            <span>GavRan Farm ई-बुक प्रिव्ह्यू</span>
            <span className="font-bold text-[#D97706]">पुढील पान: धडा १ उतारा →</span>
          </div>
        </div>
      );
    }

    if (pageIdx === 2) {
      return (
        <div className="relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-[#E5D9C3] bg-[#FAF8F2] p-3.5 text-[#133322] sm:p-4">
          <div aria-hidden="true" className="flipbook-spine-sheen pointer-events-none absolute inset-0 opacity-45" />
          <div className="relative z-10 flex items-center justify-between border-b border-[#E5D9C3] pb-2">
            <span className="text-[11px] font-bold tracking-wide text-[#B45309]">धडा १ नमुना • पान ३ / ४</span>
            <span className="rounded bg-[#15803D]/15 px-1.5 py-0.5 text-[10px] font-extrabold text-[#15803D]">मोफत वाचा</span>
          </div>
          <h2 className="relative z-10 mt-2 text-base font-extrabold leading-snug text-[#133322] sm:text-lg">
            गावरान कुक्कुटपालन परिचय व फायदे
          </h2>
          <div className="relative z-10 mt-2 min-h-0 flex-1 space-y-2.5 overflow-y-auto pr-1 text-[11.5px] leading-relaxed sm:text-xs">
            <p className="rounded-lg border border-[#E5D9C3] bg-white p-2.5 font-medium text-[#1F2937] shadow-xs">
              {ch1Intro}
            </p>
            <div className="rounded-lg border-l-4 border-[#D97706] bg-[#FEF3C7]/45 p-2.5">
              <p className="text-[11px] font-extrabold text-[#92400E]">✅ गावरान कुक्कुटपालनाचे प्रमुख फायदे:</p>
              <ul className="mt-1.5 space-y-1.5 text-[11px] leading-snug text-[#133322]">
                {ch1Benefits.map((item) => (
                  <li key={item} className="flex items-start gap-1.5">
                    <span aria-hidden="true" className="mt-0.5 shrink-0 font-bold text-[#15803D]">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="relative z-10 mt-2 flex items-center justify-between border-t border-[#E5D9C3] pt-1.5 text-[10px] font-semibold text-[#475569]">
            <span>अस्सल शेतकरी अनुभव</span>
            <span className="font-bold text-[#D97706]">पुढील पान: लसीकरण तक्ता →</span>
          </div>
        </div>
      );
    }

    return (
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-[#E5D9C3] bg-[#FAF8F2] p-3.5 text-[#133322] sm:p-4">
        <div aria-hidden="true" className="flipbook-spine-sheen pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative z-10 flex items-center justify-between border-b border-[#E5D9C3] pb-2">
          <span className="text-[11px] font-bold tracking-wide text-[#B45309]">नमुना तक्ता • पान ४ / ४</span>
          <span className="text-[10px] font-extrabold text-[#133322]">धडा ७ मधून</span>
        </div>
        <h2 className="relative z-10 mt-2 text-sm font-extrabold leading-snug text-[#133322] sm:text-base">
          नमुना लसीकरण वेळापत्रक (Vaccination Chart)
        </h2>
        <div className="relative z-10 mt-2 min-h-0 flex-1 overflow-y-auto">
          <table className="w-full border-collapse overflow-hidden rounded-lg border border-[#E5D9C3] text-left text-[10px] leading-tight sm:text-[11px]">
            <thead>
              <tr className="bg-[#133322] text-white">
                <th className="px-2 py-1.5 font-bold">वयोगट</th>
                <th className="px-2 py-1.5 font-bold">लस</th>
                <th className="px-2 py-1.5 font-bold">पद्धत</th>
              </tr>
            </thead>
            <tbody>
              {VACCINES.map(([age, name, method], rowIdx) => (
                <tr key={name} className={rowIdx % 2 === 0 ? "bg-white" : "bg-[#FAF7F0]"}>
                  <td className="border-t border-[#E5D9C3] px-2 py-1 font-bold text-[#133322]">{age}</td>
                  <td className="border-t border-[#E5D9C3] px-2 py-1 font-semibold text-[#92400E]">{name}</td>
                  <td className="border-t border-[#E5D9C3] px-2 py-1 text-[#334155]">{method}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-[10.5px] font-semibold leading-snug text-[#475569]">
            असेच सर्व १५ धडे, शेड आराखडा व १०० पिल्लांचे नफा गणित संपूर्ण ई-बुकमध्ये वाचा.
          </p>
        </div>
        <div
          className="relative z-20 mt-2 border-t border-[#E5D9C3] pt-2.5"
          onClick={(e) => e.stopPropagation()}
        >
          {unlocked ? (
            <Link
              to="/ebook-print"
              className="cta-shimmer flex w-full items-center justify-center rounded-lg bg-gradient-to-r from-[#15803D] to-[#166534] px-3 py-2.5 text-center text-xs font-extrabold text-white shadow-md transition hover:brightness-110 sm:text-sm"
            >
              संपूर्ण पुस्तक वाचा (अनलॉक झाले आहे) →
            </Link>
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onUnlockOrBuy();
              }}
              className="cta-shimmer w-full rounded-lg bg-gradient-to-r from-[#F59E0B] to-[#D97706] px-3 py-2.5 text-center text-xs font-extrabold text-[#133322] shadow-lg transition hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.99] sm:text-sm"
            >
              संपूर्ण पुस्तक वाचण्यासाठी ₹99 मध्ये अनलॉक करा
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="flex w-full flex-col items-center">
      <button
        type="button"
        onClick={handleBookTap}
        className="mb-3 inline-flex items-center gap-1.5 rounded-lg border border-[#F59E0B]/65 bg-[#0D2619]/95 px-4 py-1.5 text-xs font-extrabold text-[#F59E0B] shadow-md transition hover:-translate-y-0.5 hover:border-[#F59E0B] hover:bg-[#163D29]"
      >
        <span>अधिक पाहा / पान उलटा 👆</span>
      </button>

      <div className="flipbook-stage w-full max-w-sm">
        <div
          role="region"
          aria-label="ई-बुक झलक (Interactive 3D Flip-Book Preview)"
          tabIndex={0}
          onClick={handleBookTap}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight" || e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleBookTap();
            } else if (e.key === "ArrowLeft") {
              e.preventDefault();
              goPrev();
            }
          }}
          className={`flipbook-book relative aspect-[2/3] w-full cursor-pointer select-none rounded-xl ring-1 ring-[#F59E0B]/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F59E0B] ${
            page === 0 && !flipAnim ? "flipbook-book-idle" : "flipbook-book-reading"
          }`}
        >
          {/* Current active page */}
          <div className="absolute inset-0 z-10">{renderPageFace(page)}</div>

          {/* 3D Turning Page Leaf Overlay */}
          {flipAnim && (
            <div
              key={flipAnim.key}
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 z-20 ${
                flipAnim.dir === "next" ? "flipbook-leaf-next" : "flipbook-leaf-prev"
              }`}
            >
              {renderPageFace(flipAnim.leafPage, true)}
            </div>
          )}
        </div>
      </div>

      {/* Controls below the Flip-Book */}
      <div className="mt-4 flex w-full max-w-sm items-center justify-between gap-2">
        <button
          type="button"
          onClick={goPrev}
          disabled={page === 0}
          className="inline-flex items-center gap-1 rounded-lg border border-[#FAF7F0]/35 bg-white/10 px-3 py-2 text-xs font-bold text-[#FAF7F0] transition hover:border-[#F59E0B] hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
        >
          <span>मागील पान ←</span>
        </button>

        <div className="flex flex-col items-center gap-1">
          <span className="text-xs font-bold text-[#FAF7F0]/90" aria-live="polite">
            पान {MARATHI_DIGITS[page]} / ४
          </span>
          <div className="flex items-center gap-1.5">
            {[0, 1, 2, 3].map((dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                aria-label={`पान ${MARATHI_DIGITS[dotIdx]} वर जा`}
                aria-current={page === dotIdx ? "page" : undefined}
                onClick={() => goToPage(dotIdx)}
                className={`h-2 rounded-sm transition-all ${
                  page === dotIdx ? "w-5 bg-[#F59E0B]" : "w-2 bg-[#FAF7F0]/35 hover:bg-[#FAF7F0]/65"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              hasAutoOpenedRef.current = true;
              setAutoPlaying((prev) => !prev);
            }}
            className="mt-0.5 text-[10px] font-semibold text-[#F59E0B]/90 underline-offset-2 hover:underline"
          >
            {autoPlaying ? "⏸ ऑटो थांबवा" : "▶ ऑटो सुरू करा"}
          </button>
        </div>

        <button
          type="button"
          onClick={goNext}
          disabled={page === TOTAL_PAGES - 1}
          className="inline-flex items-center gap-1 rounded-lg border border-[#F59E0B]/70 bg-[#F59E0B]/18 px-3 py-2 text-xs font-extrabold text-[#F59E0B] transition hover:bg-[#F59E0B] hover:text-[#133322] disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
        >
          <span>पुढचे पान →</span>
        </button>
      </div>
    </div>
  );
}
