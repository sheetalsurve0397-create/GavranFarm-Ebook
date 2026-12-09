import { createFileRoute, Link } from "@tanstack/react-router";
import { KeyRound } from "lucide-react";
import { useState } from "react";
import coverAsset from "../assets/file_0000000086908211a64ccbcdb0f72060.png";
import { BuyModal } from "../components/BuyModal";
import { EBOOK } from "../components/StoreSection";
import { UnlockedBanner } from "../components/UnlockedBanner";
import { UnlockModal } from "../components/UnlockModal";
import { CHAPTER_PHOTOS } from "../content/chapter-photos";
import { BRAND, CHAPTERS, type Block } from "../content/ebook";
import { useEbookUnlock } from "../hooks/use-ebook-unlock";

export const Route = createFileRoute("/guide")({
  head: () => ({
    meta: [
      { title: "धडा १ मोफत वाचा | GavRan Farm ई-बुक" },
      { name: "description", content: "गावरान कुक्कुटपालन ई-बुकचा पहिला धडा मोफत वाचा." },
      { property: "og:title", content: "धडा १ मोफत | GavRan Farm" },
      { property: "og:description", content: "शून्यापासून विक्रीपर्यंत — पहिला धडा मोफत." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Guide,
});

function renderBlock(b: Block, i: number) {
  if ("p" in b) return <p key={i} className="my-3 leading-relaxed">{b.p}</p>;
  if ("h" in b) return <h3 key={i} className="mt-6 text-lg font-bold text-primary">{b.h}</h3>;
  if ("note" in b) return <p key={i} className="italic text-muted-foreground">({b.note})</p>;
  if ("ul" in b) return <ul key={i} className="my-3 list-disc space-y-1 pl-6">{b.ul.map((x) => <li key={x}>{x}</li>)}</ul>;
  return null;
}

function Guide() {
  const [open, setOpen] = useState(false);
  const [unlockOpen, setUnlockOpen] = useState(false);
  const { unlocked, license } = useEbookUnlock();
  const ch1Photo = CHAPTER_PHOTOS[0];
  return (
    <main className="min-h-screen bg-[#FAF7F0] font-marathi text-[#133322]">
      {unlocked && license && <UnlockedBanner license={license} />}
      <article className="mx-auto max-w-3xl px-4 py-10">
        <div className="flex flex-wrap items-center gap-2">
          <a
            href="https://gavranfarm.in"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#133322] px-4 py-2 text-sm font-bold text-white shadow-sm underline-offset-4 transition hover:bg-[#1B432D] hover:underline"
          >
            ← मुख्य वेबसाईट (gavranfarm.in)
          </a>
          <Link
            to="/"
            className="inline-flex cursor-pointer items-center rounded-lg border border-[#E5D9C3] bg-white px-3.5 py-2 text-xs font-bold text-[#133322] shadow-xs underline-offset-4 transition hover:border-[#D97706] hover:underline"
          >
            📘 ई-बुक मुख्य पान
          </Link>
        </div>
        <p className="mt-6 text-sm font-bold text-[#B45309]">मोफत नमुना</p>
        <div className="mt-2 grid gap-6 rounded-3xl border border-[#E5D9C3] bg-white p-6 shadow-[0_12px_30px_-10px_rgba(19,51,34,0.12)] sm:grid-cols-[220px_minmax(0,1fr)] sm:items-center">
          <img src={coverAsset} alt="Gavran Farm ई-बुक कव्हर" width={1024} height={1536} fetchPriority="high" className="animate-cover-float mx-auto aspect-[2/3] w-52 rounded-xl border border-[#E5D9C3] object-contain shadow-xl sm:w-full" />
          <div className="min-w-0">
            <h1 className="text-3xl font-extrabold text-[#133322]">{BRAND.title}</h1>
            <p className="mt-1 text-sm text-[#4A5D52]">
              प्रकाशक: GavRan Farm (
              <a
                href="https://gavranfarm.in"
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer font-semibold text-[#133322] underline-offset-4 transition hover:text-[#B45309] hover:underline"
              >
                {BRAND.site}
              </a>
              )
            </p>
            <span className="mt-3 inline-block rounded-full border border-[#E5D9C3] bg-[#FAF7F0] px-3 py-1 text-xs font-bold text-[#133322]">📘 १५ धड्यांची संपूर्ण मार्गदर्शिका</span>
            <div className="mt-3 flex flex-wrap items-baseline gap-3">
              <span className="text-[#4A5D52] line-through">₹199</span>
              <span className="text-3xl font-extrabold text-[#133322]">फक्त ₹९९ (₹99)</span>
              <span className="rounded-full bg-[#15803D]/15 px-3 py-1 text-xs font-bold text-[#15803D]">50% OFF</span>
            </div>
            {!unlocked && (
              <div className="mt-4 space-y-2.5">
                <button
                  type="button"
                  onClick={() => setOpen(true)}
                  className="group cta-shimmer flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#D97706] px-6 py-3 text-lg font-extrabold text-[#133322] shadow-lg transition-all duration-200 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:shadow-xl active:scale-[0.99]"
                >
                  <span>₹९९ भरून संपूर्ण ई-बुक खरेदी करा</span>
                  <span aria-hidden="true" className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1.5">→</span>
                </button>
                <button
                  type="button"
                  onClick={() => setUnlockOpen(true)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#E5D9C3] bg-[#FAF7F0] px-5 py-2.5 text-sm font-bold text-[#133322] transition hover:border-[#D97706] hover:bg-[#F6F1E7]"
                >
                  <KeyRound className="size-4 shrink-0 text-[#D97706]" aria-hidden="true" />
                  <span>ई-बुक अनलॉक करा (Unlock E-Book)</span>
                </button>
              </div>
            )}
          </div>
        </div>
        {CHAPTERS.slice(0, 1).map((c) => (
          <section key={c.title} className="mt-10 rounded-3xl border border-[#E5D9C3] bg-white p-6 shadow-sm sm:p-8">
            <p className="font-bold text-[#B45309]">धडा १</p>
            <h2 className="text-2xl font-extrabold text-[#133322]">{c.title}</h2>
            {ch1Photo && (
              <div className="chapter-photo-frame mt-4 aspect-video w-full shadow-md">
                <div className="ken-burns-motion">
                  <img
                    src={ch1Photo.src}
                    alt={ch1Photo.alt}
                    width={1280}
                    height={720}
                    referrerPolicy="no-referrer"
                    className="chapter-photo-img"
                  />
                </div>
              </div>
            )}
            {c.blocks.map(renderBlock)}
          </section>
        ))}
        <div className="mt-12 rounded-2xl border-2 border-[#E5D9C3] bg-white p-6 text-center shadow-[0_10px_28px_-8px_rgba(19,51,34,0.12)]">
          {unlocked ? (
            <>
              <p className="text-lg font-bold text-[#133322]">तुमचे सर्व १५ धडे अनलॉक आहेत!</p>
              <Link to="/ebook-print" className="mt-4 inline-block rounded-xl bg-[#15803D] px-6 py-3 font-bold text-white shadow hover:bg-[#133322]">
                संपूर्ण १५ धडे व PDF पहा →
              </Link>
            </>
          ) : (
            <>
              <p className="text-lg font-bold text-[#133322]">उर्वरित १४ धडे (धडा २ ते १५), तक्ते व नफा गणित वाचायचे आहे?</p>
              <div className="mt-4 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setOpen(true)}
                  className="group cta-shimmer inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#D97706] px-6 py-3 font-extrabold text-[#133322] shadow transition-all duration-200 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:shadow-lg"
                >
                  <span>₹९९ भरून खरेदी करा</span>
                  <span aria-hidden="true" className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1.5">→</span>
                </button>
                <button
                  type="button"
                  onClick={() => setUnlockOpen(true)}
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-[#E5D9C3] bg-[#FAF7F0] px-5 py-3 font-bold text-[#133322] transition hover:border-[#D97706] hover:bg-[#F6F1E7]"
                >
                  <KeyRound className="size-4 shrink-0 text-[#D97706]" aria-hidden="true" />
                  <span>ई-बुक अनलॉक करा (Unlock E-Book)</span>
                </button>
              </div>
            </>
          )}
        </div>
      </article>
      {open && <BuyModal product={EBOOK} onClose={() => setOpen(false)} />}
      {unlockOpen && (
        <UnlockModal
          onClose={() => setUnlockOpen(false)}
          onOpenPayment={() => {
            setUnlockOpen(false);
            setOpen(true);
          }}
        />
      )}
    </main>
  );
}
