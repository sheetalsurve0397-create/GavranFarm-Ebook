import { createFileRoute, Link } from "@tanstack/react-router";
import { KeyRound, Lock } from "lucide-react";
import { useState } from "react";
import coverAsset from "../assets/file_0000000086908211a64ccbcdb0f72060.png";
import logo from "../assets/IMG-20261121-WA0000(3).jpg";
import { BRAND, CHAPTERS } from "../content/ebook";
import { CHAPTER_PHOTOS } from "../content/chapter-photos";
import { BuyModal, RAZORPAY_LINKS, type Product } from "../components/BuyModal";
import { ChapterMedia } from "../components/ChapterMedia";
import { HeroFlipBook } from "../components/HeroFlipBook";
import { MarqueeStrip, Reveal } from "../components/MotionEffects";
import { EBOOK, StoreSection } from "../components/StoreSection";
import { ActivateEbookModal } from "../components/ActivateEbookModal";
import { UnlockedBanner } from "../components/UnlockedBanner";
import { UnlockModal } from "../components/UnlockModal";
import { useEbookUnlock } from "../hooks/use-ebook-unlock";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { unlock?: string } =>
    typeof search["unlock"] === "string" ? { unlock: search["unlock"] } : {},
  head: () => ({
    meta: [
      { title: "गावरान कुक्कुटपालन ई-बुक ₹99 | GavRan Farm" },
      {
        name: "description",
        content: "शून्यापासून विक्रीपर्यंत — 15 धड्यांची मराठी मार्गदर्शिका, फक्त ₹99.",
      },
      { property: "og:title", content: "गावरान कुक्कुटपालन ई-बुक ₹99 | GavRan Farm" },
      {
        property: "og:description",
        content: "15 धडे, लसीकरण तक्ता, 100 पिल्लांचा नफा हिशोब — फक्त ₹99.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { unlock } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [unlockOpen, setUnlockOpen] = useState(false);
  const {
    unlocked,
    license,
    pendingActivation,
    pendingPlan,
    manualUnlockRequired,
    dismissPendingActivation,
    dismissManualUnlockRequired,
    activateEbook,
  } = useEbookUnlock(unlock);

  const showUnlockModal = unlockOpen || (manualUnlockRequired && !unlocked);
  const closeUnlockModal = () => {
    setUnlockOpen(false);
    dismissManualUnlockRequired();
  };

  const openEbookReader = () => {
    void navigate({ to: "/ebook-print" });
  };

  return (
    <main className="min-h-screen bg-[#FAF7F0] font-marathi text-[#133322]">
      <div className="bg-gradient-to-br from-[#14532D] to-[#166534] text-white">
        <header className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="GavRan Farm"
              width={72}
              height={72}
              className="h-18 w-18 rounded-full shadow-md ring-2 ring-[#FDE047]/75 transition-transform duration-200 hover:scale-105"
            />
          </div>
          <a
            href="https://gavranfarm.in"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer text-sm font-semibold text-[#FDE047] underline-offset-4 transition hover:text-white hover:underline"
          >
            {BRAND.site}
          </a>
        </header>
        {unlocked && license && <UnlockedBanner license={license} />}
        <section className="relative mx-auto grid max-w-5xl gap-10 overflow-hidden px-4 py-10 md:grid-cols-2 md:items-center md:py-14">
          <div
            aria-hidden="true"
            className="animate-hero-banner pointer-events-none absolute -right-16 -top-12 h-80 w-80 rounded-full bg-[#FDE047]/15 blur-3xl"
          />
          <div className="relative flex justify-center">
            <HeroFlipBook
              coverSrc={coverAsset}
              unlocked={unlocked}
              onOpenReader={openEbookReader}
              onUnlockOrBuy={() => setProduct(EBOOK)}
            />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold leading-snug text-[#FFFFFF] md:text-4xl">
              {BRAND.title}
            </h1>
            <p className="mt-2 text-lg font-bold text-[#FDE047]">{BRAND.subtitle}</p>
            <p className="mt-3 text-[#FFFFFF]">
              प्रकाशक: GavRan Farm ({" "}
              <a
                href="https://gavranfarm.in"
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer font-semibold text-[#FDE047] underline-offset-4 transition hover:text-white hover:underline"
              >
                {BRAND.site}
              </a>
              )
            </p>
            <ul className="mt-5 space-y-2 text-[#FAF7F0]">
              <li>✅ 10 अस्सल गावरान व देशी जाती (सोनाली, सातपुडा, कावेरी, कडकनाथ…)</li>
              <li>✅ संपूर्ण लसीकरण वेळापत्रक</li>
              <li>✅ 100 पिल्लांचा खर्च व नफा तक्ता</li>
              <li>✅ ऋतुमानानुसार व्यवस्थापन, हर्बल उपचार, उबवणी व शासकीय योजना</li>
            </ul>
            {unlocked ? (
              <div className="mt-7 flex flex-col items-start gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#86EFAC]/45 bg-[#15803D]/35 px-3 py-1 text-xs font-extrabold text-[#DCFCE7]">
                  ✅ खरेदी केलेले (PRO अनलॉक)
                </span>
                <Link
                  to="/ebook-print"
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-7 py-3.5 text-base font-extrabold text-white shadow-xl ring-2 ring-[#FDE047]/65 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#166534] hover:shadow-2xl active:scale-[0.99] sm:text-lg"
                >
                  <span>📖 संपूर्ण ई-बुक वाचा (सर्व 15 धडे खुले)</span>
                  <span
                    aria-hidden="true"
                    className="inline-block text-[#FDE047] transition-transform duration-200 ease-out group-hover:translate-x-1.5"
                  >
                    →
                  </span>
                </Link>
              </div>
            ) : (
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={RAZORPAY_LINKS.ebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group cta-shimmer inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#F59E0B] to-[#D97706] px-8 py-3.5 text-lg font-extrabold text-[#133322] shadow-xl transition-all duration-200 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-2xl active:scale-[0.99]"
                >
                  <span>आत्ताच खरेदी करा — ₹99</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1.5"
                  >
                    →
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => setUnlockOpen(true)}
                  className="group inline-flex items-center gap-2 rounded-lg border-2 border-[#FAF7F0]/45 bg-white/10 px-5 py-3 text-base font-bold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#F59E0B] hover:bg-white/15 hover:shadow-md active:scale-[0.99]"
                >
                  <KeyRound className="size-4 shrink-0 text-[#F59E0B]" aria-hidden="true" />
                  <span>ई-बुक अनलॉक करा (Unlock E-Book)</span>
                </button>
                <Link
                  to="/ebook-print"
                  className="group inline-flex items-center gap-2 rounded-lg border-2 border-[#F59E0B]/80 bg-[#133322] px-6 py-3 text-lg font-bold text-[#FAF7F0] shadow-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#F59E0B]/15 hover:shadow-md active:scale-[0.99]"
                >
                  <span>📘 ई-बुक वाचा (धडा 1 मोफत)</span>
                  <span
                    aria-hidden="true"
                    className="inline-block text-[#F59E0B] transition-transform duration-200 ease-out group-hover:translate-x-1.5"
                  >
                    →
                  </span>
                </Link>
              </div>
            )}
          </div>
        </section>
      </div>

      <MarqueeStrip />

      <StoreSection
        unlocked={unlocked}
        onBuy={setProduct}
        onUnlock={unlocked ? undefined : () => setUnlockOpen(true)}
      />
      <section className="mx-auto max-w-5xl px-4 py-16">
        <Reveal>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-extrabold text-[#133322]">
              {unlocked ? "15 धडे (सर्व धडे अनलॉक झाले आहेत)" : "15 धडे (धडा 1 मोफत • धडा 2 ते 15 लॉक)"}
            </h2>
            {!unlocked && (
              <button
                type="button"
                onClick={() => setUnlockOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5D9C3] bg-white px-4 py-2 text-sm font-bold text-[#133322] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D97706] hover:shadow-md"
              >
                <KeyRound className="size-4 shrink-0 text-[#D97706]" aria-hidden="true" />
                <span>ई-बुक अनलॉक करा (Unlock E-Book)</span>
              </button>
            )}
          </div>
        </Reveal>
        <ol className="grid gap-3.5 sm:grid-cols-2">
          {CHAPTERS.map((c, i) => {
            const thumb = CHAPTER_PHOTOS[i];
            return (
              <li key={c.title}>
                <Reveal delayMs={(i % 6) * 55}>
                  {i === 0 || unlocked ? (
                    <Link
                      to="/ebook-print"
                      hash={`dhada-${i + 1}`}
                      className="group flex items-center justify-between gap-3 rounded-xl border border-[#E5D9C3] bg-white p-3 font-bold text-[#133322] shadow-[0_6px_20px_-6px_rgba(19,51,34,0.1)] transition-all duration-200 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:border-[#D97706] hover:shadow-[0_14px_28px_-8px_rgba(19,51,34,0.18)] active:scale-[0.99]"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        {thumb && (
                          <span className="chapter-photo-frame block h-14 w-20 shrink-0 rounded-lg sm:h-16 sm:w-24">
                            <ChapterMedia media={thumb} variant="thumb" lazy />
                          </span>
                        )}
                        <span className="min-w-0 leading-snug">
                          {i + 1}. {c.title}
                        </span>
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[#15803D]/12 px-2.5 py-0.5 text-xs font-extrabold text-[#15803D]">
                        <span>{i === 0 && !unlocked ? "मोफत वाचा" : "वाचा"}</span>
                        <span
                          aria-hidden="true"
                          className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1"
                        >
                          →
                        </span>
                      </span>
                    </Link>
                  ) : (
                    <a
                      href={RAZORPAY_LINKS.ebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${i + 1}. ${c.title} — लॉक केलेला धडा`}
                      className="group flex w-full items-center justify-between gap-3 rounded-xl border border-[#E5D9C3] bg-white p-3 text-left font-semibold text-[#133322] shadow-[0_6px_20px_-6px_rgba(19,51,34,0.1)] transition-all duration-200 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:border-[#D97706] hover:shadow-[0_14px_28px_-8px_rgba(19,51,34,0.18)] active:scale-[0.99]"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        {thumb && (
                          <span className="chapter-photo-frame block h-14 w-20 shrink-0 rounded-lg sm:h-16 sm:w-24">
                            <ChapterMedia media={thumb} variant="thumb" lazy />
                          </span>
                        )}
                        <span className="min-w-0 leading-snug">
                          {i + 1}. {c.title}
                        </span>
                      </span>
                      <span className="inline-flex shrink-0 items-center justify-center rounded-md bg-[#F59E0B]/15 p-1.5 text-[#D97706]">
                        <Lock className="size-4 shrink-0" aria-hidden="true" />
                      </span>
                    </a>
                  )}
                </Reveal>
              </li>
            );
          })}
        </ol>
      </section>
      <footer className="border-t-4 border-[#F59E0B] bg-[#133322] py-8 text-center text-sm text-[#FAF7F0]">
        <p className="font-semibold text-[#F59E0B]">© 2026 GavRan Farm • {BRAND.author}</p>
        <p className="mt-1 text-white/90">
          <a
            href="https://gavranfarm.in"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer font-semibold text-[#F59E0B] underline-offset-4 transition hover:text-[#FCD34D] hover:underline"
          >
            {BRAND.site}
          </a>{" "}
          | WhatsApp: {BRAND.whatsapp}
        </p>
      </footer>

      {product && <BuyModal product={product} onClose={() => setProduct(null)} />}
      {showUnlockModal && (
        <UnlockModal
          blockedDirectUnlock={manualUnlockRequired}
          onClose={closeUnlockModal}
          onOpenPayment={() => {
            closeUnlockModal();
            setProduct(EBOOK);
          }}
        />
      )}
      {pendingActivation && !unlocked && (
        <ActivateEbookModal
          plan={pendingPlan}
          onActivate={activateEbook}
          onClose={dismissPendingActivation}
        />
      )}
    </main>
  );
}
