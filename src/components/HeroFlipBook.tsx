import { Link } from "@tanstack/react-router";
import { Lock } from "lucide-react";
import type {
  CSSProperties,
  PointerEvent as ReactPointerEvent,
  TouchEvent as ReactTouchEvent,
} from "react";
import { useEffect, useRef, useState } from "react";
import { CHAPTERS, VACCINES } from "../content/ebook";

type HeroFlipBookProps = {
  coverSrc: string;
  unlocked: boolean;
  onUnlockOrBuy: () => void;
  onOpenReader?: () => void;
};

type FlipAnim = {
  dir: "next" | "prev";
  leafPage: number;
  key: number;
};

const TOTAL_PAGES = 4;

function extractFirstChapterHighlights() {
  const ch1 = CHAPTERS[0];
  let intro =
    "महाराष्ट्रात अस्सल गावरान कोंबड्या आणि गावरान अंड्यांना वर्षभर मोठी मागणी असते. चविष्ट व पौष्टिक असल्याने शहरी व ग्रामीण भागात याला दुप्पट दर मिळतो.";
  let benefits = [
    "कमी भांडवलात 100 ते 200 पिल्लांपासून सुरक्षित सुरुवात शक्य.",
    "उत्तम रोगप्रतिकारक शक्तीमुळे मरतूक अत्यंत कमी राहते.",
    "घरगुती, अझोला व मुक्त संचार खाद्यामुळे उत्पादन खर्च 30-40% वाचतो.",
    "एका कोंबडीपासून वर्षाला सुमारे 150 ते 180 अंडी उत्पादन मिळते.",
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

export function HeroFlipBook({
  coverSrc,
  unlocked,
  onUnlockOrBuy,
  onOpenReader,
}: HeroFlipBookProps) {
  const [page, setPage] = useState(0);
  const [autoPlaying, setAutoPlaying] = useState(true);
  const [flipAnim, setFlipAnim] = useState<FlipAnim | null>(null);
  const [tilt, setTilt] = useState<{ rx: number; ry: number; active: boolean }>({
    rx: 2.5,
    ry: -11,
    active: false,
  });
  const timerRef = useRef<number | null>(null);
  const animCounterRef = useRef(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const lastSwipeAtRef = useRef(0);
  const bookRef = useRef<HTMLDivElement | null>(null);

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
    }, 620);
  };

  useEffect(() => {
    if (!autoPlaying) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const autoTimer = window.setTimeout(() => {
      if (page < TOTAL_PAGES - 1) {
        triggerTurn(page + 1, "next", page);
      } else {
        triggerTurn(0, "prev", 0);
      }
    }, 3500);

    return () => {
      window.clearTimeout(autoTimer);
    };
  }, [autoPlaying, page]);

  const goNext = () => {
    if (page >= TOTAL_PAGES - 1) return;
    triggerTurn(page + 1, "next", page);
  };

  const goPrev = () => {
    if (page <= 0) return;
    triggerTurn(page - 1, "prev", page - 1);
  };

  const goToPage = (target: number) => {
    if (target === page || target < 0 || target >= TOTAL_PAGES) return;
    if (target > page) {
      triggerTurn(target, "next", page);
    } else {
      triggerTurn(target, "prev", target);
    }
  };

  const handleOpenReader = () => {
    if (onOpenReader) {
      onOpenReader();
      return;
    }
    if (page < TOTAL_PAGES - 1) {
      triggerTurn(page + 1, "next", page);
    } else {
      triggerTurn(0, "prev", 0);
    }
  };

  const handleBookTap = () => {
    if (Date.now() - lastSwipeAtRef.current < 350) {
      return;
    }
    if (page === 0 && onOpenReader) {
      onOpenReader();
      return;
    }
    if (page < TOTAL_PAGES - 1) {
      triggerTurn(page + 1, "next", page);
    } else {
      triggerTurn(0, "prev", 0);
    }
  };

  const updateTiltFromClientPoint = (clientX: number, clientY: number) => {
    const el = bookRef.current;
    if (!el) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    const nx = Math.max(-1, Math.min(1, ((clientX - rect.left) / rect.width) * 2 - 1));
    const ny = Math.max(-1, Math.min(1, ((clientY - rect.top) / rect.height) * 2 - 1));
    const baseRy = page === 0 ? -9 : -2;
    const baseRx = page === 0 ? 2 : 0;

    setTilt({
      rx: Number((baseRx - ny * 9).toFixed(2)),
      ry: Number((baseRy + nx * 12).toFixed(2)),
      active: true,
    });
  };

  const resetTilt = () => {
    setTilt({
      rx: page === 0 ? 2.5 : 0.5,
      ry: page === 0 ? -11 : -3,
      active: false,
    });
  };

  const handleTouchStart = (e: ReactTouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    updateTiltFromClientPoint(touch.clientX, touch.clientY);
  };

  const handleTouchMove = (e: ReactTouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    updateTiltFromClientPoint(touch.clientX, touch.clientY);
  };

  const handleTouchEnd = (e: ReactTouchEvent<HTMLDivElement>) => {
    resetTilt();
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = e.changedTouches[0];
    if (!start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) >= 36 && Math.abs(dx) > Math.abs(dy) * 1.1) {
      lastSwipeAtRef.current = Date.now();
      if (dx < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    updateTiltFromClientPoint(e.clientX, e.clientY);
  };

  const handlePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (!start) return;

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy) * 1.15) {
      lastSwipeAtRef.current = Date.now();
      if (dx < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const bookStyle = {
    "--book-rx": `${tilt.active ? tilt.rx : page === 0 ? 2.5 : 0.5}deg`,
    "--book-ry": `${tilt.active ? tilt.ry : page === 0 ? -11 : -3}deg`,
    "--book-scale": tilt.active ? "1.025" : "1",
  } as CSSProperties;

  const renderPageFace = (pageIdx: number, isLeaf = false) => {
    if (pageIdx === 0) {
      return (
        <div className="group relative h-full w-full cursor-pointer overflow-hidden rounded-xl bg-gradient-to-br from-[#14532D] to-[#166534] ring-1 ring-inset ring-[#FDE047]/45">
          <img
            src={coverSrc}
            alt="Gavran Farm ई-बुक कव्हर"
            width={1024}
            height={1536}
            fetchPriority={isLeaf ? undefined : "high"}
            draggable={false}
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
          {!isLeaf && (
            <div aria-hidden="true" className="flipbook-gold-shimmer pointer-events-none" />
          )}
          <div
            aria-hidden="true"
            className="flipbook-spine-sheen pointer-events-none absolute inset-0"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-3 w-px bg-[#FDE047]/25"
          />
        </div>
      );
    }

    if (pageIdx === 1) {
      return (
        <div className="relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-[#E5D9C3] bg-[#FAF8F2] p-3.5 text-[#133322] sm:p-4">
          <div
            aria-hidden="true"
            className="flipbook-spine-sheen pointer-events-none absolute inset-0 opacity-45"
          />
          <div className="relative z-10 flex items-center justify-between border-b border-[#E5D9C3] pb-2">
            <span className="text-[11px] font-bold tracking-wide text-[#B45309]">
              अनुक्रमणिका • पान 2/4
            </span>
            <span className="text-[10px] font-bold text-[#15803D]">15 धडे</span>
          </div>
          <h2 className="relative z-10 mt-2 text-base font-extrabold text-[#133322] sm:text-lg">
            या पुस्तकात काय आहे?
          </h2>
          <ol className="relative z-10 mt-2 min-h-0 flex-1 space-y-1 overflow-y-auto pr-1 text-[11px] leading-snug sm:text-xs">
            {CHAPTERS.map((chapter, idx) => (
              <li
                key={chapter.title}
                className="flex items-start justify-between gap-1.5 border-b border-[#E5D9C3]/55 pb-0.5 last:border-b-0"
              >
                <span className="flex min-w-0 items-start gap-1.5">
                  <span className="shrink-0 font-extrabold text-[#D97706]">{idx + 1}.</span>
                  <span className="min-w-0 font-semibold text-[#133322]">{chapter.title}</span>
                </span>
                {idx === 0 ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      goToPage(2);
                    }}
                    className="shrink-0 rounded bg-[#15803D]/15 px-1.5 py-0.5 text-[9px] font-extrabold text-[#15803D] transition hover:bg-[#15803D]/25"
                  >
                    मोफत वाचा →
                  </button>
                ) : unlocked ? (
                  <Link
                    to="/ebook-print"
                    hash={`dhada-${idx + 1}`}
                    onClick={(e) => e.stopPropagation()}
                    className="shrink-0 rounded bg-[#15803D]/15 px-1.5 py-0.5 text-[9px] font-extrabold text-[#15803D] transition hover:bg-[#15803D]/25"
                  >
                    वाचा →
                  </Link>
                ) : (
                  <Lock className="mt-0.5 size-3 shrink-0 text-[#D97706]" aria-hidden="true" />
                )}
              </li>
            ))}
          </ol>
          <div className="relative z-10 mt-2 flex items-center justify-between border-t border-[#E5D9C3] pt-1.5 text-[10px] font-semibold text-[#475569]">
            <span>GavRan Farm ई-बुक प्रिव्ह्यू</span>
            <span className="font-bold text-[#D97706]">पुढील पान: धडा 1 उतारा →</span>
          </div>
        </div>
      );
    }

    if (pageIdx === 2) {
      return (
        <div className="relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-[#E5D9C3] bg-[#FAF8F2] p-3.5 text-[#133322] sm:p-4">
          <div
            aria-hidden="true"
            className="flipbook-spine-sheen pointer-events-none absolute inset-0 opacity-45"
          />
          <div className="relative z-10 flex items-center justify-between border-b border-[#E5D9C3] pb-2">
            <span className="text-[11px] font-bold tracking-wide text-[#B45309]">
              धडा 1 नमुना • पान 3/4
            </span>
            <span className="rounded bg-[#15803D]/15 px-1.5 py-0.5 text-[10px] font-extrabold text-[#15803D]">
              मोफत वाचा
            </span>
          </div>
          <h2 className="relative z-10 mt-2 text-base font-extrabold leading-snug text-[#133322] sm:text-lg">
            गावरान कुक्कुटपालन परिचय व फायदे
          </h2>
          <div className="relative z-10 mt-2 min-h-0 flex-1 space-y-2.5 overflow-y-auto pr-1 text-[11.5px] leading-relaxed sm:text-xs">
            <p className="rounded-lg border border-[#E5D9C3] bg-white p-2.5 font-medium text-[#111827] shadow-xs">
              {ch1Intro}
            </p>
            <div className="rounded-lg border-l-4 border-[#D97706] bg-[#FEF3C7]/45 p-2.5">
              <p className="text-[11px] font-extrabold text-[#92400E]">
                ✅ गावरान कुक्कुटपालनाचे प्रमुख फायदे:
              </p>
              <ul className="mt-1.5 space-y-1.5 text-[11px] leading-snug text-[#111827]">
                {ch1Benefits.map((item) => (
                  <li key={item} className="flex items-start gap-1.5">
                    <span aria-hidden="true" className="mt-0.5 shrink-0 font-bold text-[#15803D]">
                      •
                    </span>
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
        <div
          aria-hidden="true"
          className="flipbook-spine-sheen pointer-events-none absolute inset-0 opacity-45"
        />
        <div className="relative z-10 flex items-center justify-between border-b border-[#E5D9C3] pb-2">
          <span className="text-[11px] font-bold tracking-wide text-[#B45309]">
            नमुना तक्ता • पान 4/4
          </span>
          <span className="text-[10px] font-extrabold text-[#133322]">धडा 7 मधून</span>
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
                  <td className="border-t border-[#E5D9C3] px-2 py-1 font-bold text-[#133322]">
                    {age}
                  </td>
                  <td className="border-t border-[#E5D9C3] px-2 py-1 font-semibold text-[#92400E]">
                    {name}
                  </td>
                  <td className="border-t border-[#E5D9C3] px-2 py-1 text-[#111827]">{method}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-[10.5px] font-semibold leading-snug text-[#1F2937]">
            असेच सर्व 15 धडे, शेड आराखडा व 100 पिल्लांचे नफा गणित संपूर्ण ई-बुकमध्ये वाचा.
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
      <div className="flipbook-stage w-full max-w-sm">
        <div className={`flipbook-float-wrap ${tilt.active ? "flipbook-tilting" : ""}`}>
          <div
            ref={bookRef}
            role="region"
            aria-label="ई-बुक झलक (Interactive 3D Flip-Book Preview)"
            tabIndex={0}
            style={bookStyle}
            onClick={handleBookTap}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
            onTouchCancel={() => {
              touchStartRef.current = null;
              resetTilt();
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerLeave={resetTilt}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => {
              pointerStartRef.current = null;
              resetTilt();
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleBookTap();
              } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                goPrev();
              }
            }}
            className={`flipbook-book relative aspect-[2/3] w-full cursor-pointer touch-pan-y select-none rounded-xl ring-1 ring-[#FDE047]/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047] ${
              tilt.active ? "flipbook-tilting" : ""
            } ${page === 0 ? "" : "flipbook-book-reading"}`}
          >
            {/* Realistic 3D stacked paper edges on the right side */}
            <div aria-hidden="true" className="flipbook-paper-stack" />

            {/* Current active page */}
            <div className="relative z-10 h-full w-full">{renderPageFace(page)}</div>

            {/* Subtle under-page shadow during 3D page turn */}
            {flipAnim && (
              <div
                key={`shadow-${flipAnim.key}`}
                aria-hidden="true"
                className="flipbook-under-shadow pointer-events-none absolute inset-0 z-15 rounded-xl"
              />
            )}

            {/* 3D Turning Page Leaf Overlay with dynamic crease shadow */}
            {flipAnim && (
              <div
                key={flipAnim.key}
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 z-20 ${
                  flipAnim.dir === "next" ? "flipbook-leaf-next" : "flipbook-leaf-prev"
                }`}
              >
                {renderPageFace(flipAnim.leafPage, true)}
                <div className="flipbook-crease-shadow pointer-events-none absolute inset-0 rounded-xl" />
              </div>
            )}
          </div>
        </div>
        {/* Breathing soft ground shadow beneath levitating 3D book */}
        <div aria-hidden="true" className="flipbook-ground-shadow" />
      </div>

      {/* Prompt directly below the 3D book cover */}
      <button
        type="button"
        onClick={handleOpenReader}
        className="flipbook-prompt-pulse mt-4 inline-flex cursor-pointer items-center justify-center rounded-xl border border-[#FDE047]/55 bg-[#0D2619]/80 px-4 py-2 text-center text-xs font-bold text-[#FDE047] transition hover:scale-[1.02] hover:border-[#FDE047] hover:bg-[#14532D] sm:text-sm"
      >
        📖 पुस्तक उघडण्यासाठी कव्हरवर क्लिक करा (Tap cover to open)
      </button>
      {page > 0 && (
        <p className="mt-2 text-center text-[11px] font-semibold text-[#FAF7F0]/85">
          ← डावीकडे किंवा उजवीकडे स्वाइप करून पान उलटा →
        </p>
      )}

      {/* Controls below the Flip-Book */}
      <div className="mt-3.5 flex w-full max-w-sm items-center justify-between gap-2">
        <button
          type="button"
          onClick={goPrev}
          disabled={page === 0}
          className="inline-flex items-center gap-1 rounded-lg border border-[#FAF7F0]/35 bg-white/10 px-3 py-2 text-xs font-bold text-[#FAF7F0] transition hover:border-[#FDE047] hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
        >
          <span>मागील पान ←</span>
        </button>

        <div className="flex flex-col items-center gap-1">
          <span className="text-xs font-bold text-[#FAF7F0]/90" aria-live="polite">
            पान {page + 1}/4
          </span>
          <div className="flex items-center gap-1.5">
            {[0, 1, 2, 3].map((dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                aria-label={`पान ${dotIdx + 1} वर जा`}
                aria-current={page === dotIdx ? "page" : undefined}
                onClick={() => goToPage(dotIdx)}
                className={`h-2 rounded-sm transition-all ${
                  page === dotIdx ? "w-5 bg-[#FDE047]" : "w-2 bg-[#FAF7F0]/35 hover:bg-[#FAF7F0]/65"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setAutoPlaying((prev) => !prev);
            }}
            className="mt-0.5 text-[10px] font-semibold text-[#FDE047]/90 underline-offset-2 hover:underline"
          >
            {autoPlaying ? "⏸ ऑटो थांबवा" : "▶ ऑटो सुरू करा"}
          </button>
        </div>

        <button
          type="button"
          onClick={goNext}
          disabled={page === TOTAL_PAGES - 1}
          className="inline-flex items-center gap-1 rounded-lg border border-[#F59E0B]/70 bg-[#F59E0B]/18 px-3 py-2 text-xs font-extrabold text-[#FDE047] transition hover:bg-[#F59E0B] hover:text-[#133322] disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm"
        >
          <span>पुढचे पान →</span>
        </button>
      </div>
    </div>
  );
}
