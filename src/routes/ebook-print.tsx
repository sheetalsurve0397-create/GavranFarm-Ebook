import { createFileRoute, Link } from "@tanstack/react-router";
import { Crown, KeyRound, Lock } from "lucide-react";
import { useEffect, useState } from "react";
import logoAsset from "../assets/IMG-20261121-WA0000(3).jpg";
import coverAsset from "../assets/file_0000000086908211a64ccbcdb0f72060.png";
import { ActivateEbookModal } from "../components/ActivateEbookModal";
import { BuyModal, RAZORPAY_LINKS, type Product } from "../components/BuyModal";
import { EbookFlipReader } from "../components/EbookFlipReader";
import { OfflineStatusBadge, PWAInstallButton } from "../components/PWAInstallButton";
import { EBOOK } from "../components/StoreSection";
import { UnlockedBanner } from "../components/UnlockedBanner";
import { UnlockModal } from "../components/UnlockModal";
import { useEbookUnlock } from "../hooks/use-ebook-unlock";
import { useOfflineEbookSync } from "../hooks/use-pwa-offline";

export const Route = createFileRoute("/ebook-print")({
  validateSearch: (search: Record<string, unknown>): { unlock?: string } =>
    typeof search["unlock"] === "string" ? { unlock: search["unlock"] } : {},
  head: () => ({
    meta: [
      { title: "गावरान कुक्कुटपालन ई-बुक ₹99 | GavRan Farm" },
      {
        name: "description",
        content: "15 धड्यांची संपूर्ण गावरान कुक्कुटपालन मार्गदर्शिका — फक्त ₹99 (इन-ॲप ऑफलाइन रीडर).",
      },
      { property: "og:title", content: "गावरान कुक्कुटपालन ई-बुक ₹99 | GavRan Farm" },
      {
        property: "og:description",
        content: "शून्यापासून विक्रीपर्यंत — 15 धडे, फक्त ₹99, GavRan Farm.",
      },
      { property: "og:type", content: "book" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: EbookPrint,
});

const SUPPORT_EMAIL = "support@gavranfarm.in";

export function EbookPrint() {
  const { unlock } = Route.useSearch();
  const [buyProduct, setBuyProduct] = useState<Product | null>(null);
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
  const openUnlockPopup = () => setUnlockOpen(true);
  const showUnlockModal = unlockOpen || (manualUnlockRequired && !unlocked);
  const closeUnlockModal = () => {
    setUnlockOpen(false);
    dismissManualUnlockRequired();
  };

  useOfflineEbookSync();

  useEffect(() => {
    const blockPrintAndSaveShortcuts = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && (key === "p" || key === "s" || key === "u")) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      if (e.key === "PrintScreen") {
        e.preventDefault();
      }
    };

    window.addEventListener("keydown", blockPrintAndSaveShortcuts, { capture: true });
    return () => {
      window.removeEventListener("keydown", blockPrintAndSaveShortcuts, { capture: true });
    };
  }, []);

  return (
    <div
      className="ebook min-h-screen select-none bg-[#F6F1E7] font-marathi text-[#111827]"
      onContextMenu={(e) => e.preventDefault()}
    >
      <div className="print:hidden">
        {unlocked && license && (
          <div
            aria-hidden="true"
            className="no-print pointer-events-none fixed bottom-3 right-3 z-30 select-none rounded bg-white/75 px-2.5 py-1 text-xs font-medium text-[#133322]/50 backdrop-blur-[1px]"
          >
            Licensed to: {license.mobile || license.email || license.paymentId}
          </div>
        )}
        <header className="no-print relative z-20 border-b border-[#F59E0B]/35 bg-[#133322] text-white shadow-md">
          <div className="mx-auto flex max-w-[218mm] flex-col gap-1.5 px-3 py-2 sm:gap-2 sm:px-4 sm:py-2.5">
            <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
              <div className="flex flex-nowrap items-center gap-1.5 overflow-x-auto sm:gap-2">
                <a
                  href="https://gavranfarm.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-full bg-white/10 px-2 py-1 text-xs font-bold text-white underline-offset-4 transition hover:bg-white/20 hover:underline sm:rounded-lg sm:px-3.5 sm:py-1.5 sm:text-sm"
                >
                  <span>← मुख्य वेबसाईट</span>
                  <span className="hidden sm:inline">(gavranfarm.in)</span>
                </a>
                <Link
                  to="/"
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-full border border-white/25 px-2 py-1 text-xs font-semibold text-white/90 underline-offset-4 transition hover:bg-white/10 hover:underline sm:rounded-lg sm:px-3 sm:py-1.5"
                >
                  <span aria-hidden="true">📘</span>
                  <span className="hidden sm:inline">ई-बुक</span>
                  <span>मुखपृष्ठ</span>
                </Link>
                <PWAInstallButton />
              </div>

              <div className="flex w-full flex-wrap items-center gap-1.5 sm:w-auto sm:gap-2">
                <OfflineStatusBadge />

                {unlocked ? (
                  license && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[#FDE047]/40 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#FDE047] sm:px-3 sm:py-1 sm:text-xs">
                      <Crown className="size-3.5 shrink-0" aria-hidden="true" />
                      <span>स्वागत आहे, {license.name?.trim() || "GavRan वाचक"} • PRO वाचक</span>
                    </span>
                  )
                ) : (
                  <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:items-center">
                    <a
                      href={RAZORPAY_LINKS.ebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-lg bg-[#F59E0B] px-2.5 py-1.5 text-xs font-extrabold text-[#133322] shadow transition hover:bg-[#D97706] sm:px-4 sm:py-1.5 sm:text-sm"
                    >
                      <Lock className="size-3.5 shrink-0" aria-hidden="true" />
                      <span className="sm:hidden">₹99 खरेदी करा</span>
                      <span className="hidden sm:inline">₹99 भरून खरेदी करा</span>
                    </a>
                    <button
                      type="button"
                      onClick={openUnlockPopup}
                      className="inline-flex cursor-pointer items-center justify-center gap-1 whitespace-nowrap rounded-lg bg-[#15803D] px-2.5 py-1.5 text-xs font-bold text-white shadow transition hover:opacity-90 sm:px-4 sm:py-1.5 sm:text-sm"
                    >
                      <KeyRound className="size-3.5 shrink-0" aria-hidden="true" />
                      <span className="sm:hidden">अनलॉक करा</span>
                      <span className="hidden sm:inline">ई-बुक अनलॉक करा (Unlock E-Book)</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {!unlocked && (
              <span className="hidden w-full text-xs opacity-90 sm:block">
                फक्त धडा 1 मोफत वाचण्यासाठी खुला आहे. पेमेंट केल्यानंतर &apos;ई-बुक अनलॉक करा&apos; वर नाव,
                मोबाईल नंबर व Razorpay Payment ID टाका.
              </span>
            )}
          </div>
        </header>

        {unlocked && license && <UnlockedBanner license={license} showGreeting={false} />}

        {/* Secure In-App Offline Interactive Reader */}
        <EbookFlipReader
          coverSrc={coverAsset}
          logoSrc={logoAsset}
          supportEmail={SUPPORT_EMAIL}
          unlocked={unlocked}
          license={license}
          onOpenUnlock={openUnlockPopup}
        />

        {buyProduct && <BuyModal product={buyProduct} onClose={() => setBuyProduct(null)} />}
        {showUnlockModal && (
          <UnlockModal
            blockedDirectUnlock={manualUnlockRequired}
            onClose={closeUnlockModal}
            onOpenPayment={() => {
              closeUnlockModal();
              setBuyProduct(EBOOK);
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
      </div>

      {/* Print-to-PDF Protection Notice if invoked via browser print dialog */}
      <div className="hidden print:flex print:min-h-screen print:items-center print:justify-center print:p-8 print:text-center">
        <div className="rounded-2xl border-2 border-[#133322] p-8">
          <p className="text-xl font-extrabold text-[#133322]">
            🔒 GavRan Farm ई-बुक सुरक्षित इन-ॲप वाचनासाठी संरक्षित आहे.
          </p>
          <p className="mt-2 text-sm text-[#3D5245]">
            हे ई-बुक डाउनलोड किंवा प्रिंट करता येत नाही. कृपया होम स्क्रीनवर सेव्ह करून थेट ॲपमध्ये ऑफलाइन वाचा.
          </p>
        </div>
      </div>
    </div>
  );
}
