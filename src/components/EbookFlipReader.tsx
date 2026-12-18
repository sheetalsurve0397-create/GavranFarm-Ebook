import { ChevronDown, ChevronLeft, ChevronRight, KeyRound, Lock } from "lucide-react";
import type { PointerEvent as ReactPointerEvent, TouchEvent as ReactTouchEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { CHAPTER_PHOTOS } from "../content/chapter-photos";
import { BRAND, CHAPTERS } from "../content/ebook";
import { CONCLUSION, CONCLUSION_TITLE, INTRO_SIGN } from "../content/ebook-additions";
import { FAQ_TITLE, FAQS } from "../content/ebook-expansion";
import { EXTRAS } from "../content/ebook-extras";
import type { EbookLicense } from "../hooks/use-ebook-unlock";
import { RAZORPAY_LINKS } from "./BuyModal";
import { ChapterMedia } from "./ChapterMedia";
import { EbookFooter, renderEbookBlock } from "./EbookContentRenderer";

type EbookFlipReaderProps = {
  coverSrc: string;
  logoSrc: string;
  supportEmail: string;
  unlocked: boolean;
  license: EbookLicense | null;
  onOpenUnlock: () => void;
};

type FlipAnim = {
  dir: "next" | "prev";
  fromPage: number;
  key: number;
};

function resolveInitialPageFromHash(unlocked: boolean): number {
  if (typeof window === "undefined") return 0;
  const match = /^#dhada-(\d+)$/.exec(window.location.hash.trim());
  if (!match) return 0;
  const num = Number.parseInt(match[1] ?? "", 10);
  if (!Number.isFinite(num) || num < 1 || num > CHAPTERS.length) return 0;
  if (!unlocked && num > 1) return num;
  return num;
}

export function EbookFlipReader({
  coverSrc,
  logoSrc,
  supportEmail,
  unlocked,
  license,
  onOpenUnlock,
}: EbookFlipReaderProps) {
  const totalPages = unlocked ? CHAPTERS.length + 3 : CHAPTERS.length + 1;
  const [page, setPage] = useState<number>(0);
  const [flipAnim, setFlipAnim] = useState<FlipAnim | null>(null);
  const timerRef = useRef<number | null>(null);
  const animCounterRef = useRef(0);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const lastSwipeAtRef = useRef(0);

  useEffect(() => {
    const syncHashPage = () => {
      const target = resolveInitialPageFromHash(unlocked);
      if (target > 0) {
        setPage(target);
      }
    };
    syncHashPage();
    window.addEventListener("hashchange", syncHashPage);
    return () => {
      window.removeEventListener("hashchange", syncHashPage);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, [unlocked]);

  const scrollReaderToTop = () => {
    if (typeof window === "undefined") return;
    const el = stageRef.current;
    if (el && typeof el.scrollIntoView === "function") {
      const rect = el.getBoundingClientRect();
      if (rect.top < 0 || rect.top > 180) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const turnToPage = (targetPage: number, explicitDir?: "next" | "prev") => {
    const bounded = Math.max(0, Math.min(totalPages - 1, targetPage));
    if (bounded === page) return;

    const dir: "next" | "prev" = explicitDir ?? (bounded > page ? "next" : "prev");
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    animCounterRef.current += 1;
    setFlipAnim({ dir, fromPage: page, key: animCounterRef.current });
    setPage(bounded);
    scrollReaderToTop();

    timerRef.current = window.setTimeout(() => {
      setFlipAnim(null);
      timerRef.current = null;
    }, 520);
  };

  const goNext = () => {
    if (page >= totalPages - 1) return;
    turnToPage(page + 1, "next");
  };

  const goPrev = () => {
    if (page <= 0) return;
    turnToPage(page - 1, "prev");
  };

  const handleCoverActivate = () => {
    if (Date.now() - lastSwipeAtRef.current < 320) return;
    turnToPage(1, "next");
  };

  const handleTouchStart = (e: ReactTouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: ReactTouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = e.changedTouches[0];
    if (!start || !touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy) * 1.15) {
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

  const handlePointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const start = pointerStartRef.current;
    pointerStartRef.current = null;
    if (!start) return;

    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      lastSwipeAtRef.current = Date.now();
      if (dx < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  };

  const getPageLabel = (p: number) => {
    if (p === 0) return "मुखपृष्ठ (Cover)";
    if (p >= 1 && p <= CHAPTERS.length) return `धडा ${p} / ${CHAPTERS.length}`;
    if (p === CHAPTERS.length + 1) return "प्रश्नोत्तरे (FAQ)";
    return "समारोप";
  };

  const renderWatermarkOverlay = (pageIdx: number) => (
    <div
      aria-hidden="true"
      data-testid={`page-${pageIdx}-watermark-logo`}
      className="ebook-watermark-overlay pointer-events-none absolute inset-0 z-20 flex select-none items-center justify-center"
    >
      <img
        src={logoSrc}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="w-[260px] max-w-[74%] select-none opacity-[0.14] mix-blend-multiply sm:w-[310px]"
      />
    </div>
  );

  const renderPageContent = (pageIdx: number, isLeaf = false) => {
    // Page 0: Clean Green Cover Card with ONLY the centered 3D book image openable
    if (pageIdx === 0) {
      const bookCoverImg = (
        <img
          src={coverSrc}
          alt="Gavran Farm ई-बुक कव्हर"
          width={1024}
          height={1536}
          draggable={false}
          className="aspect-[2/3] h-auto w-full object-cover"
        />
      );

      return (
        <section className="ebook-cover relative flex flex-col items-center rounded-2xl border border-[#FDE047]/35 bg-gradient-to-br from-[#14532D] to-[#166534] px-4 py-5 text-center text-[#FFFFFF] shadow-lg sm:px-10 sm:py-9">
          <a
            href="https://gavranfarm.in"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer text-xs font-bold tracking-widest text-[#FDE047] underline-offset-4 transition hover:underline sm:text-sm"
          >
            {BRAND.site}
          </a>

          {isLeaf ? (
            <div className="reader-3d-book-btn mt-4 w-48 overflow-hidden rounded-xl border-2 border-[#FDE047]/55 sm:w-60">
              {bookCoverImg}
            </div>
          ) : (
            <button
              type="button"
              onClick={handleCoverActivate}
              aria-label="उघडण्यासाठी पुस्तकावर क्लिक करा"
              className="reader-3d-book-btn mt-4 w-48 cursor-pointer overflow-hidden rounded-xl border-2 border-[#FDE047]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047] sm:w-60"
            >
              {bookCoverImg}
            </button>
          )}

          <p className="mt-3 mb-0 text-xs font-bold !text-[#FDE047] sm:text-sm">
            📖 उघडण्यासाठी पुस्तकावर क्लिक करा
          </p>

          <h1 className="mt-3 text-2xl font-extrabold leading-snug !text-[#FFFFFF] sm:text-3xl">
            {BRAND.title}
          </h1>
          <p className="mt-1 text-base font-bold !text-[#FDE047] sm:text-xl">{BRAND.subtitle}</p>
          <p className="mt-2 inline-flex items-center rounded-full border border-[#FDE047]/45 bg-[#FDE047]/15 px-4 py-1 text-sm font-bold !text-[#FDE047]">
            {unlocked ? "✅ खरेदी केलेले (PRO अनलॉक)" : "ई-बुक किंमत: फक्त ₹99"}
          </p>
          <p className="mt-3 text-sm font-semibold !text-[#FFFFFF] sm:text-base">
            प्रकाशक: GavRan Farm (
            <a
              href="https://gavranfarm.in"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer font-bold text-[#FDE047] underline-offset-4 transition hover:underline"
            >
              {BRAND.site}
            </a>
            )
          </p>
          <p className="text-xs !text-[#FFFFFF]/90 sm:text-sm">
            {BRAND.address} | ईमेल: <span className="text-[#FDE047]">{supportEmail}</span>
          </p>
        </section>
      );
    }

    // Pages 1..15: Chapters
    if (pageIdx >= 1 && pageIdx <= CHAPTERS.length) {
      const chapterIdx = pageIdx - 1;
      const c = CHAPTERS[chapterIdx];
      if (!c) return null;
      const photo = CHAPTER_PHOTOS[chapterIdx];
      const canRead = chapterIdx === 0 || unlocked;

      if (!canRead) {
        return (
          <div className="relative rounded-2xl border border-[#E5D9C3] bg-[#FAF8F2] p-4 text-[#111827] shadow-md sm:p-10">
            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="chapter-no">धडा {pageIdx}</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-3 py-1 text-xs font-bold text-accent">
                  <Lock className="size-3.5" aria-hidden="true" />
                  लॉक केलेला धडा
                </span>
              </div>
              <h2 className="mt-2 text-2xl font-extrabold text-[#0B2E21]">{c.title}</h2>
              {photo && (
                <div className="chapter-photo-frame relative my-4 aspect-video w-full shadow-md">
                  <ChapterMedia media={photo} variant="chapter" lazy />
                  <div className="absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-foreground/80 px-3 py-1 text-xs font-bold text-background backdrop-blur-sm">
                    <Lock className="size-3.5" aria-hidden="true" />
                    प्रीमियम धडा
                  </div>
                </div>
              )}

              <div className="mt-5 rounded-2xl border border-primary/20 bg-secondary/75 p-6 text-center">
                <div className="mx-auto mb-3 flex size-14 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <Lock className="size-7" aria-hidden="true" />
                </div>
                <h3 className="!mt-0 text-lg font-extrabold text-primary">
                  धडा {pageIdx} वाचण्यासाठी लॉक आहे
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  संपूर्ण मार्गदर्शन, शास्त्रशुद्ध तक्ते व शेतकरी टिप्स वाचण्यासाठी पेमेंट आवश्यक आहे (किंवा ₹799 वार्षिक
                  PRO प्लॅनमध्ये मोफत).
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <a
                    href={RAZORPAY_LINKS.ebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-success px-6 py-3 text-base font-bold text-primary-foreground shadow-lg transition hover:opacity-90"
                  >
                    <Lock className="size-4" aria-hidden="true" />
                    ₹99 भरून ई-बुक खरेदी करा →
                  </a>
                  <button
                    type="button"
                    onClick={onOpenUnlock}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-primary bg-primary/10 px-5 py-3 text-sm font-bold text-primary transition hover:bg-primary/20"
                  >
                    <KeyRound className="size-4" aria-hidden="true" />
                    ई-बुक अनलॉक करा
                  </button>
                </div>
              </div>
            </div>
            {renderWatermarkOverlay(pageIdx)}
            <EbookFooter />
          </div>
        );
      }

      return (
        <article
          id={isLeaf ? undefined : `dhada-${pageIdx}`}
          className="ebook-page relative !my-0 !w-full !min-h-0 rounded-2xl border border-[#E5D9C3] bg-[#FAF8F2] !px-4 !pt-4 !pb-12 text-[#111827] shadow-md sm:!px-12 sm:!pt-8 sm:!pb-16"
        >
          <div className="relative z-10">
            <div className="chapter-no">
              {chapterIdx === 0 && !unlocked ? `धडा ${pageIdx} (मोफत नमुना)` : `धडा ${pageIdx}`}
            </div>
            <h2>{c.title}</h2>
            {photo && !isLeaf && (
              <div className="chapter-photo-frame my-3 mb-5 aspect-video w-full shadow-md">
                <ChapterMedia media={photo} variant="chapter" lazy={chapterIdx > 0} />
              </div>
            )}
            {c.blocks.map(renderEbookBlock)}
            {EXTRAS[chapterIdx] && (
              <>
                <div className="ebook-tip">
                  <strong>💡 खास शेतकरी टीप:</strong> {EXTRAS[chapterIdx].tip}
                </div>
                <div className="ebook-check">
                  <strong>✅ मुख्य सारांश</strong>
                  <ul>
                    {EXTRAS[chapterIdx].checklist.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </div>
          {renderWatermarkOverlay(pageIdx)}
          {unlocked && license && chapterIdx >= 1 && (
            <div className="license-watermark" data-testid={`chapter-${pageIdx}-watermark`}>
              Licensed to: {license.mobile || license.email || license.paymentId}
            </div>
          )}
          <EbookFooter />
        </article>
      );
    }

    // Page 16: FAQ (unlocked)
    if (pageIdx === CHAPTERS.length + 1) {
      return (
        <article className="ebook-page relative !my-0 !w-full !min-h-0 rounded-2xl border border-[#E5D9C3] bg-[#FAF8F2] !px-5 !pt-6 !pb-16 text-[#111827] shadow-md sm:!px-12 sm:!pt-10 sm:!pb-20">
          <div className="relative z-10">
            <h2>{FAQ_TITLE}</h2>
            <div className="mt-4 space-y-4">
              {FAQS.map(([q, a]) => (
                <div key={q} className="ebook-faq-item">
                  <h3>{q}</h3>
                  <p>{a}</p>
                </div>
              ))}
            </div>
          </div>
          {renderWatermarkOverlay(pageIdx)}
          {license && (
            <div className="license-watermark">
              Licensed to: {license.mobile || license.email || license.paymentId}
            </div>
          )}
          <EbookFooter />
        </article>
      );
    }

    // Page 17: Conclusion (unlocked)
    return (
      <article className="ebook-page relative !my-0 !w-full !min-h-0 rounded-2xl border border-[#E5D9C3] bg-[#FAF8F2] !px-5 !pt-6 !pb-16 text-[#111827] shadow-md sm:!px-12 sm:!pt-10 sm:!pb-20">
        <div className="relative z-10">
          <h2>{CONCLUSION_TITLE}</h2>
          {CONCLUSION.map((t) => (
            <p key={t}>{t}</p>
          ))}
          <p className="mt-6 text-right font-semibold">{INTRO_SIGN}</p>
        </div>
        {renderWatermarkOverlay(pageIdx)}
        {license && (
          <div className="license-watermark">
            Licensed to: {license.mobile || license.email || license.paymentId}
          </div>
        )}
        <EbookFooter />
      </article>
    );
  };

  return (
    <div
      ref={stageRef}
      className="no-print mx-auto max-w-[218mm] scroll-mt-14 px-2.5 py-2.5 sm:px-6 sm:py-6"
    >
      {/* Slim Sticky Chapter Selector Bar */}
      <div className="sticky top-0 z-20 mb-2.5 flex items-center gap-1.5 rounded-xl border border-[#E5D9C3] bg-white/95 px-2 py-1.5 shadow-sm backdrop-blur-xs sm:mb-4 sm:gap-2 sm:px-3 sm:py-2">
        <button
          type="button"
          onClick={goPrev}
          disabled={page === 0}
          aria-label="मागील पान ←"
          className="inline-flex shrink-0 cursor-pointer items-center gap-0.5 whitespace-nowrap rounded-lg border border-[#D5C7AE] bg-[#FAF7F0] px-2 py-1.5 text-xs font-bold text-[#133322] transition hover:border-[#D97706] hover:bg-[#F3E9D7] disabled:cursor-not-allowed disabled:opacity-40 sm:px-3.5 sm:text-sm"
        >
          <ChevronLeft className="hidden size-4 shrink-0 sm:inline" aria-hidden="true" />
          <span>← मागील</span>
        </button>

        <div className="relative min-w-0 flex-1">
          <label className="sr-only" htmlFor="reader-chapter-jump">
            धडा 1 ते 15 निवडा
          </label>
          <select
            id="reader-chapter-jump"
            aria-label="धडा 1 ते 15 निवडा"
            value={page}
            onChange={(e) => turnToPage(Number(e.target.value))}
            className="w-full min-w-0 cursor-pointer appearance-none truncate rounded-lg border border-[#D5C7AE] bg-[#FAF7F0] py-1.5 pl-2.5 pr-7 text-xs font-bold text-[#133322] focus:border-[#15803D] focus:outline-none sm:pl-3 sm:pr-8 sm:text-sm"
          >
            <option value={0}>📘 धडा 1 ते 15 निवडा</option>
            {CHAPTERS.map((ch, idx) => (
              <option key={ch.title} value={idx + 1}>
                {idx === 0 || unlocked ? "📖" : "🔒"} धडा {idx + 1}: {ch.title}
              </option>
            ))}
            {unlocked && (
              <>
                <option value={CHAPTERS.length + 1}>❓ {FAQ_TITLE}</option>
                <option value={CHAPTERS.length + 2}>✨ {CONCLUSION_TITLE}</option>
              </>
            )}
          </select>
          <ChevronDown
            className="pointer-events-none absolute right-2 top-1/2 size-3.5 -translate-y-1/2 text-[#133322]/75 sm:size-4"
            aria-hidden="true"
          />
        </div>

        <button
          type="button"
          onClick={goNext}
          disabled={page === totalPages - 1}
          aria-label="पुढचे पान →"
          className="inline-flex shrink-0 cursor-pointer items-center gap-0.5 whitespace-nowrap rounded-lg bg-[#15803D] px-2.5 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#14532D] disabled:cursor-not-allowed disabled:opacity-40 sm:px-3.5 sm:text-sm"
        >
          <span>पुढचे →</span>
          <ChevronRight className="hidden size-4 shrink-0 sm:inline" aria-hidden="true" />
        </button>
      </div>

      {/* Clean Standard Container Reader with Smooth Page-Flip Transition */}
      <div
        className="reader-flip-stage relative mx-auto w-full select-none"
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={() => {
          touchStartRef.current = null;
        }}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          pointerStartRef.current = null;
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            goNext();
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            goPrev();
          }
        }}
      >
        <div className="relative z-10">{renderPageContent(page)}</div>

        {/* Cast shadow onto incoming page during 3D curl */}
        {flipAnim && (
          <div
            key={`under-${flipAnim.key}`}
            aria-hidden="true"
            className="reader-under-shadow pointer-events-none absolute inset-0 z-15 rounded-2xl"
          />
        )}

        {/* 3D Turning Page Curl Leaf with moving fold shadow */}
        {flipAnim && (
          <div
            key={flipAnim.key}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-2xl ${
              flipAnim.dir === "next" ? "reader-leaf-next" : "reader-leaf-prev"
            }`}
          >
            {renderPageContent(flipAnim.fromPage, true)}
            <div className="reader-fold-shadow pointer-events-none absolute inset-0 rounded-2xl" />
          </div>
        )}
      </div>

      {/* Bottom Reader Navigation Bar */}
      <div className="mt-4 flex items-center justify-between gap-2 rounded-2xl border border-[#E5D9C3] bg-white/95 px-3.5 py-3 shadow-sm">
        <button
          type="button"
          onClick={goPrev}
          disabled={page === 0}
          className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#D5C7AE] bg-[#FAF7F0] px-3.5 py-2.5 text-xs font-bold text-[#133322] transition hover:border-[#D97706] hover:bg-[#F3E9D7] disabled:cursor-not-allowed disabled:opacity-40 sm:px-5 sm:text-sm"
        >
          <span>मागील पान ←</span>
        </button>

        <div className="text-center">
          <span
            className="block text-xs font-extrabold text-[#133322] sm:text-sm"
            aria-live="polite"
          >
            {getPageLabel(page)}
          </span>
          <span className="hidden text-[11px] text-[#4A5D52] sm:block">
            स्वाइप करा किंवा बटण दाबून पान उलटा
          </span>
        </div>

        <button
          type="button"
          onClick={goNext}
          disabled={page === totalPages - 1}
          className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-[#F59E0B] px-3.5 py-2.5 text-xs font-extrabold text-[#133322] shadow transition hover:bg-[#D97706] disabled:cursor-not-allowed disabled:opacity-40 sm:px-5 sm:text-sm"
        >
          <span>पुढचे पान →</span>
        </button>
      </div>
    </div>
  );
}
