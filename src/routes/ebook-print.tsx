import { createFileRoute, Link } from "@tanstack/react-router";
import { KeyRound, Lock } from "lucide-react";
import { useState } from "react";
import logoAsset from "../assets/IMG-20261121-WA0000(3).jpg";
import coverAsset from "../assets/file_0000000086908211a64ccbcdb0f72060.png";
import { BuyModal, RAZORPAY_LINKS, type Product } from "../components/BuyModal";
import { ChapterMedia } from "../components/ChapterMedia";
import { EBOOK } from "../components/StoreSection";
import { UnlockedBanner } from "../components/UnlockedBanner";
import { UnlockModal } from "../components/UnlockModal";
import { CHAPTER_PHOTOS } from "../content/chapter-photos";
import { BRAND, BREEDS, CHAPTERS, ROI, VACCINES, type Block } from "../content/ebook";
import { CONCLUSION, CONCLUSION_TITLE, INTRO, INTRO_SIGN, INTRO_TITLE, ROI500 } from "../content/ebook-additions";
import { FAQ_TITLE, FAQS } from "../content/ebook-expansion";
import { EXTRAS } from "../content/ebook-extras";
import { useEbookUnlock } from "../hooks/use-ebook-unlock";

export const Route = createFileRoute("/ebook-print")({
  head: () => ({
    meta: [
      { title: "गावरान कुक्कुटपालन ई-बुक ₹९९ (₹99) | GavRan Farm" },
      { name: "description", content: "१५ धड्यांची संपूर्ण गावरान कुक्कुटपालन मार्गदर्शिका — फक्त ₹९९ (₹99)." },
      { property: "og:title", content: "गावरान कुक्कुटपालन ई-बुक ₹९९ | GavRan Farm" },
      { property: "og:description", content: "शून्यापासून विक्रीपर्यंत — १५ धडे, फक्त ₹९९ (₹99), GavRan Farm." },
      { property: "og:type", content: "book" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: EbookPrint,
});

const MR = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
const mr = (n: number) =>
  String(n)
    .split("")
    .map((d) => MR[Number(d)] ?? d)
    .join("");

const SUPPORT_EMAIL = "support@gavranfarm.in";

function Footer() {
  return (
    <div className="ebook-footer">
      GavRan Farm — गावरान कुक्कुटपालन मार्गदर्शन | अधिकृत वेबसाइट:{" "}
      <a
        href="https://gavranfarm.in"
        target="_blank"
        rel="noopener noreferrer"
        className="cursor-pointer font-semibold text-[#0E3A2A] underline-offset-2 transition hover:underline"
      >
        {BRAND.site}
      </a>
    </div>
  );
}

function Table({ kind }: { kind: "breeds" | "vaccine" | "roi" | "roi500" }) {
  if (kind === "breeds")
    return (
      <table className="ebook-table">
        <thead>
          <tr>
            <th>#</th>
            <th>जात</th>
            <th>वैशिष्ट्ये</th>
          </tr>
        </thead>
        <tbody>
          {BREEDS.map((r, i) => (
            <tr key={r[0]}>
              <td>{mr(i + 1)}</td>
              <td className="font-semibold">{r[0]}</td>
              <td>{r[1]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  if (kind === "vaccine")
    return (
      <table className="ebook-table">
        <thead>
          <tr>
            <th>पिल्लाचे वय (दिवस)</th>
            <th>लसीचे नाव (Vaccine)</th>
            <th>देण्याची पद्धत</th>
          </tr>
        </thead>
        <tbody>
          {VACCINES.map((r) => (
            <tr key={r[0]}>
              {r.map((c, j) => (
                <td key={j}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    );
  const rows = kind === "roi500" ? ROI500 : ROI;
  return (
    <table className="ebook-table">
      <thead>
        <tr>
          <th>तपशील ({kind === "roi500" ? "५००" : "१००"} पिल्लांची बॅच)</th>
          <th className="text-right">अंदाजे खर्च / उत्पन्न (₹)</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r[0]} className={r[2] ? "font-bold" : ""}>
            <td>{r[0]}</td>
            <td className="text-right whitespace-nowrap">{r[1]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function CustomTable({ table }: { table: Extract<Block, { customTable: unknown }>["customTable"] }) {
  return (
    <div className="ebook-table-wrap">
      <table className="ebook-table">
        <thead>
          <tr>
            {table.headers.map((header) => (
              <th key={header}>{header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, rowIndex) => (
            <tr key={`${rowIndex}-${row[0]}`} className={table.boldLastRow && rowIndex === table.rows.length - 1 ? "font-bold" : ""}>
              {row.map((cell, cellIndex) => (
                <td key={`${cellIndex}-${cell}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ShedDiagram() {
  return (
    <svg className="shed-diagram" viewBox="0 0 1000 700" role="img" aria-labelledby="shed-title shed-desc">
      <title id="shed-title">१०० ते २०० कोंबड्यांसाठी आदर्श शेड व मुक्त संचार क्षेत्राचा नकाशा</title>
      <desc id="shed-desc">पूर्व-पश्चिम दिशेतील रात्रीचा शेड, ड्रिंकर्स, फिडर्स, घरटी, दोन फिरती चरण क्षेत्रे, सावलीची झाडे आणि धूळ स्नान कोपरा.</desc>
      <defs>
        <marker id="arrow" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--primary)" />
        </marker>
        <pattern id="fence" width="18" height="18" patternUnits="userSpaceOnUse">
          <path d="M0 0L18 18M18 0L0 18" stroke="var(--muted-foreground)" strokeWidth="1" opacity="0.45" />
        </pattern>
      </defs>
      <rect x="0" y="0" width="1000" height="700" rx="18" fill="var(--card)" />
      <text x="500" y="42" textAnchor="middle" fontSize="25" fontWeight="700" fill="var(--primary)">
        १०० ते २०० कोंबड्यांसाठी आदर्श नकाशा
      </text>
      <g stroke="var(--primary)" strokeWidth="3" markerStart="url(#arrow)" markerEnd="url(#arrow)">
        <line x1="185" y1="90" x2="815" y2="90" />
      </g>
      <text x="145" y="98" textAnchor="end" fontSize="22" fontWeight="700" fill="var(--primary)">
        पश्चिम
      </text>
      <text x="855" y="98" fontSize="22" fontWeight="700" fill="var(--primary)">
        पूर्व
      </text>
      <text x="500" y="122" textAnchor="middle" fontSize="17" fill="var(--muted-foreground)">
        शेडची लांबी पूर्व–पश्चिम दिशेने
      </text>

      <rect x="100" y="155" width="800" height="180" rx="8" fill="var(--secondary)" stroke="var(--primary)" strokeWidth="4" />
      <path d="M80 165L500 125L920 165" fill="none" stroke="var(--gold)" strokeWidth="14" strokeLinecap="round" />
      <text x="500" y="178" textAnchor="middle" fontSize="22" fontWeight="700" fill="var(--primary)">
        छप्पर असलेला रात्रीचा शेड — २०० ते ४०० चौ. फूट
      </text>
      <text x="500" y="202" textAnchor="middle" fontSize="15" fill="var(--muted-foreground)">
        ३ ते ४ इंच कोरडे तूस • वरच्या बाजूने हवा खेळती
      </text>

      <g>
        <rect x="125" y="225" width="190" height="82" rx="8" fill="var(--card)" stroke="var(--gold)" strokeWidth="2" />
        <text x="220" y="250" textAnchor="middle" fontSize="18" fontWeight="700" fill="var(--foreground)">
          घरटी / खुराडे
        </text>
        <text x="220" y="277" textAnchor="middle" fontSize="15" fill="var(--muted-foreground)">
          अंधारी एका बाजूला
        </text>
        <text x="220" y="298" textAnchor="middle" fontSize="14" fill="var(--muted-foreground)">
          मऊ गवत व कडा
        </text>
      </g>
      <g>
        <circle cx="450" cy="258" r="35" fill="var(--card)" stroke="var(--primary)" strokeWidth="3" />
        <path d="M425 258H475" stroke="var(--primary)" strokeWidth="4" />
        <text x="450" y="316" textAnchor="middle" fontSize="18" fontWeight="700" fill="var(--foreground)">
          पाणी / ड्रिंकर्स
        </text>
      </g>
      <g>
        <path d="M605 226L645 226L636 275H614Z" fill="var(--card)" stroke="var(--accent)" strokeWidth="3" />
        <ellipse cx="625" cy="280" rx="42" ry="12" fill="var(--card)" stroke="var(--accent)" strokeWidth="3" />
        <text x="625" y="316" textAnchor="middle" fontSize="18" fontWeight="700" fill="var(--foreground)">
          खाद्य / फिडर्स
        </text>
      </g>
      <rect x="785" y="325" width="90" height="25" fill="var(--card)" stroke="var(--primary)" strokeWidth="3" />
      <text x="830" y="375" textAnchor="middle" fontSize="16" fill="var(--primary)">
        पक्षींसाठी दार
      </text>

      <rect x="100" y="350" width="800" height="260" fill="url(#fence)" stroke="var(--primary)" strokeWidth="4" />
      <line x1="500" y1="350" x2="500" y2="610" stroke="var(--primary)" strokeWidth="3" strokeDasharray="10 8" />
      <rect x="125" y="375" width="350" height="46" rx="8" fill="var(--card)" opacity="0.94" />
      <text x="300" y="405" textAnchor="middle" fontSize="20" fontWeight="700" fill="var(--primary)">
        चरण क्षेत्र A — पहिले १५ दिवस
      </text>
      <rect x="525" y="375" width="350" height="46" rx="8" fill="var(--card)" opacity="0.94" />
      <text x="700" y="405" textAnchor="middle" fontSize="20" fontWeight="700" fill="var(--primary)">
        चरण क्षेत्र B — पुढील १५ दिवस
      </text>
      <text x="300" y="448" textAnchor="middle" fontSize="15" fill="var(--foreground)">
        मेथी घास / बरसीम • ६ फूट जाळी
      </text>
      <text x="700" y="448" textAnchor="middle" fontSize="15" fill="var(--foreground)">
        विश्रांती व नवीन पेरणी • वरची जाळी
      </text>

      <g stroke="var(--primary)" strokeWidth="5" fill="var(--secondary)">
        <path d="M190 555V490" fill="none" />
        <circle cx="190" cy="482" r="45" />
        <path d="M405 555V495" fill="none" />
        <circle cx="405" cy="486" r="42" />
        <path d="M610 555V490" fill="none" />
        <circle cx="610" cy="482" r="45" />
        <path d="M820 555V495" fill="none" />
        <circle cx="820" cy="486" r="42" />
      </g>
      <text x="190" y="582" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--primary)">
        शेवगा
      </text>
      <text x="405" y="582" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--primary)">
        तुती
      </text>
      <text x="610" y="582" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--primary)">
        हादगा
      </text>
      <text x="820" y="582" textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--primary)">
        कडुलिंब
      </text>

      <rect x="675" y="520" width="105" height="64" rx="12" fill="var(--secondary)" stroke="var(--gold)" strokeWidth="3" />
      <text x="727" y="545" textAnchor="middle" fontSize="15" fontWeight="700" fill="var(--foreground)">
        धूळ स्नान
      </text>
      <text x="727" y="566" textAnchor="middle" fontSize="12" fill="var(--foreground)">
        वाळू + राख
      </text>
      <text x="500" y="650" textAnchor="middle" fontSize="18" fontWeight="700" fill="var(--primary)">
        दोन्ही क्षेत्रे दर १५ दिवसांनी बदला • सुरक्षित कुंपण • मोकळी हवा व सावली
      </text>
      <text x="500" y="678" textAnchor="middle" fontSize="14" fill="var(--muted-foreground)">
        नकाशा प्रमाणात नाही; पक्षीसंख्या व जागेनुसार मापे बदलावीत.
      </text>
    </svg>
  );
}

function renderBlock(b: Block, i: number) {
  if ("p" in b) return <p key={i}>{b.p}</p>;
  if ("h" in b) return <h3 key={i}>{b.h}</h3>;
  if ("note" in b) return <p key={i} className="italic text-muted-foreground">({b.note})</p>;
  if ("ul" in b) return <ul key={i}>{b.ul.map((x) => <li key={x}>{x}</li>)}</ul>;
  if ("customTable" in b) return <CustomTable key={i} table={b.customTable} />;
  if ("diagram" in b) return <ShedDiagram key={i} />;
  return <Table key={i} kind={b.table} />;
}

function EbookPrint() {
  const [buyProduct, setBuyProduct] = useState<Product | null>(null);
  const [unlockOpen, setUnlockOpen] = useState(false);
  const { unlocked, license } = useEbookUnlock();
  const openUnlockPopup = () => setUnlockOpen(true);
  const openBuyPopup = () => setBuyProduct(EBOOK);

  return (
    <div className="ebook min-h-screen bg-[#F6F1E7] font-marathi text-[#133322]">
      <img src={logoAsset} alt="" aria-hidden="true" className="print-watermark" />
      {unlocked && license && (
        <div
          aria-hidden="true"
          className="no-print pointer-events-none fixed bottom-3 right-3 z-30 select-none rounded bg-white/75 px-2.5 py-1 text-xs font-medium text-[#133322]/50 backdrop-blur-[1px]"
        >
          Licensed to: {license.mobile}
        </div>
      )}
      <div className="no-print sticky top-0 z-20 border-b border-[#F59E0B]/35 bg-[#133322] text-white shadow-md">
        <div className="mx-auto flex max-w-[210mm] flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="https://gavranfarm.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-white/10 px-3.5 py-2 text-sm font-bold text-white underline-offset-4 transition hover:bg-white/20 hover:underline"
            >
              ← मुख्य वेबसाईट (gavranfarm.in)
            </a>
            <Link
              to="/"
              className="inline-flex cursor-pointer items-center rounded-lg border border-white/25 px-3 py-2 text-xs font-semibold text-white/90 underline-offset-4 transition hover:bg-white/10 hover:underline"
            >
              📘 ई-बुक मुखपृष्ठ
            </Link>
          </div>
          {unlocked ? (
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg bg-[#F59E0B] px-5 py-2.5 text-sm font-extrabold text-[#133322] shadow hover:bg-[#D97706] sm:text-base"
            >
              📥 संपूर्ण १५ धड्यांची PDF सेव्ह करा (Download PDF)
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={openBuyPopup}
                className="inline-flex items-center gap-2 rounded-lg bg-[#F59E0B] px-4 py-2 text-sm font-extrabold text-[#133322] shadow hover:bg-[#D97706] sm:text-base"
              >
                <Lock className="size-4 shrink-0" aria-hidden="true" />
                <span>₹९९ भरून खरेदी करा</span>
              </button>
              <button
                type="button"
                onClick={openUnlockPopup}
                className="inline-flex items-center gap-2 rounded-lg bg-[#15803D] px-4 py-2 text-sm font-bold text-white shadow hover:opacity-90 sm:text-base"
              >
                <KeyRound className="size-4 shrink-0" aria-hidden="true" />
                <span>ई-बुक अनलॉक करा (Unlock E-Book)</span>
              </button>
            </div>
          )}
          <span className="w-full text-xs opacity-90">
            {unlocked
              ? "संपूर्ण १५ धडे अनलॉक आहेत. वरच्या बटणावर क्लिक करून संपूर्ण ई-बुकची PDF सेव्ह करू शकता."
              : "फक्त धडा १ मोफत वाचण्यासाठी खुला आहे. पेमेंट केल्यानंतर 'ई-बुक अनलॉक करा' वर मोबाईल नंबर व Payment ID टाका."}
          </span>
        </div>
      </div>

      {unlocked && license && <UnlockedBanner license={license} />}

      <section className="ebook-page ebook-cover">
        <a
          href="https://gavranfarm.in"
          target="_blank"
          rel="noopener noreferrer"
          className="cursor-pointer text-sm font-semibold tracking-widest text-primary underline-offset-4 transition hover:underline"
        >
          {BRAND.site}
        </a>
        <img src={coverAsset} alt="Gavran Farm ई-बुक कव्हर" width={1024} height={1536} className="cover-img" />
        <h1>{BRAND.title}</h1>
        <p className="text-xl">{BRAND.subtitle}</p>
        <p className="mt-2 inline-flex items-center rounded-full bg-accent/15 px-4 py-1 text-base font-bold text-accent">
          ई-बुक किंमत: फक्त ₹९९ (₹99)
        </p>
        <p className="mt-3 text-lg font-semibold">
          प्रकाशक: GavRan Farm (
          <a
            href="https://gavranfarm.in"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer text-primary underline-offset-4 transition hover:underline"
          >
            {BRAND.site}
          </a>
          )
        </p>
        <p>{BRAND.address}</p>
        <p>
          वेबसाइट:{" "}
          <a
            href="https://gavranfarm.in"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer font-semibold text-primary underline-offset-4 transition hover:underline"
          >
            {BRAND.site}
          </a>{" "}
          | ईमेल: {SUPPORT_EMAIL}
        </p>
        <img src={logoAsset} alt="" aria-hidden="true" className="page-watermark" />
        <Footer />
      </section>

      <section className="ebook-page has-watermark">
        <h2>{INTRO_TITLE}</h2>
        {INTRO.map((t) => (
          <p key={t}>{t}</p>
        ))}
        <p className="mt-6 text-right font-semibold">{INTRO_SIGN}</p>
        <img src={logoAsset} alt="" aria-hidden="true" className="page-watermark" />
        <Footer />
      </section>

      <section className="ebook-page has-watermark">
        <h2>अनुक्रमणिका</h2>
        <ol className="toc space-y-1.5">
          {CHAPTERS.map((c, i) => (
            <li key={c.title}>
              {i === 0 || unlocked ? (
                <a href={`#dhada-${i + 1}`} className="inline-flex flex-wrap items-center gap-2 font-semibold text-primary hover:underline">
                  <span>
                    धडा {mr(i + 1)}: {c.title}
                  </span>
                  <span className="rounded-md bg-success/15 px-2.5 py-0.5 text-xs font-bold text-success">
                    {i === 0 ? "मोफत वाचा" : "अनलॉक ✓"}
                  </span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={openUnlockPopup}
                  className="inline-flex flex-wrap items-center gap-2 text-left text-foreground/90 transition hover:text-primary hover:underline"
                >
                  <Lock className="size-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>
                    धडा {mr(i + 1)}: {c.title}
                  </span>
                  <span className="rounded-md bg-accent/15 px-2.5 py-0.5 text-xs font-bold text-accent">लॉक • ₹९९</span>
                </button>
              )}
            </li>
          ))}
        </ol>
        <img src={logoAsset} alt="" aria-hidden="true" className="page-watermark" />
        <Footer />
      </section>

      {(unlocked ? CHAPTERS : CHAPTERS.slice(0, 1)).map((c, i) => {
        const photo = CHAPTER_PHOTOS[i];
        return (
          <section key={c.title} id={`dhada-${i + 1}`} className="ebook-page has-watermark scroll-mt-28">
            <div className="chapter-no">
              धडा {mr(i + 1)} {i === 0 && !unlocked ? "(मोफत नमुना)" : ""}
            </div>
            <h2>{c.title}</h2>
            {photo && (
              <div className="chapter-photo-frame my-3 mb-5 aspect-video w-full shadow-md">
                <ChapterMedia media={photo} variant="chapter" lazy={i > 0} />
              </div>
            )}
            {c.blocks.map(renderBlock)}
            {EXTRAS[i] && (
              <>
                <div className="ebook-tip">
                  <strong>💡 खास शेतकरी टीप:</strong> {EXTRAS[i].tip}
                </div>
                <div className="ebook-check">
                  <strong>✅ मुख्य सारांश</strong>
                  <ul>
                    {EXTRAS[i].checklist.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              </>
            )}
            <img src={logoAsset} alt="" aria-hidden="true" className="page-watermark" />
            {unlocked && license && i >= 1 && (
              <div className="license-watermark" data-testid={`chapter-${i + 1}-watermark`}>
                Licensed to: {license.mobile}
              </div>
            )}
            <Footer />
          </section>
        );
      })}

      {unlocked ? (
        <>
          <section className="ebook-page has-watermark">
            <h2>{FAQ_TITLE}</h2>
            <div className="mt-4 space-y-4">
              {FAQS.map(([q, a]) => (
                <div key={q} className="ebook-faq-item">
                  <h3>{q}</h3>
                  <p>{a}</p>
                </div>
              ))}
            </div>
            <img src={logoAsset} alt="" aria-hidden="true" className="page-watermark" />
            {license && <div className="license-watermark">Licensed to: {license.mobile}</div>}
            <Footer />
          </section>

          <section className="ebook-page has-watermark">
            <h2>{CONCLUSION_TITLE}</h2>
            {CONCLUSION.map((t) => (
              <p key={t}>{t}</p>
            ))}
            <p className="mt-6 text-right font-semibold">{INTRO_SIGN}</p>
            <img src={logoAsset} alt="" aria-hidden="true" className="page-watermark" />
            {license && <div className="license-watermark">Licensed to: {license.mobile}</div>}
            <Footer />
          </section>
        </>
      ) : (
        <>
          {CHAPTERS.slice(1).map((c, offset) => {
            const chapterIndex = offset + 1;
            const photo = CHAPTER_PHOTOS[chapterIndex];
            return (
              <section
                key={c.title}
                id={`dhada-${chapterIndex + 1}`}
                onClick={openUnlockPopup}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    openUnlockPopup();
                  }
                }}
                aria-label={`धडा ${mr(chapterIndex + 1)}: ${c.title} — ₹९९ भरून संपूर्ण ई-बुक अनलॉक करा`}
                className="ebook-page no-print scroll-mt-28 cursor-pointer border-2 border-dashed border-primary/35 transition hover:border-accent"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="chapter-no">धडा {mr(chapterIndex + 1)}</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-3 py-1 text-xs font-bold text-accent">
                    <Lock className="size-3.5" aria-hidden="true" />
                    लॉक केलेला धडा (₹९९)
                  </span>
                </div>
                <h2>{c.title}</h2>
                {photo && (
                  <div className="chapter-photo-frame relative my-3 aspect-video w-full shadow-md">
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
                    धडा {mr(chapterIndex + 1)} वाचण्यासाठी लॉक आहे
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    संपूर्ण मार्गदर्शन, शास्त्रशुद्ध तक्ते व शेतकरी टिप्स वाचण्यासाठी पेमेंट आवश्यक आहे.
                  </p>
                  <span className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-success px-6 py-3 text-base font-bold text-primary-foreground shadow-lg">
                    <KeyRound className="size-4" aria-hidden="true" />
                    ई-बुक अनलॉक करा (Unlock E-Book)
                  </span>
                </div>
              </section>
            );
          })}

          <section className="ebook-page no-print border-2 border-primary/30 bg-card text-center">
            <div className="mx-auto max-w-xl py-8">
              <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-primary/10 text-primary">
                <Lock className="size-8" aria-hidden="true" />
              </div>
              <h2 className="text-2xl font-extrabold text-primary">संपूर्ण १५ धडे व PDF फक्त ₹९९ (₹99) मध्ये</h2>
              <p className="mt-3 text-base text-muted-foreground">
                धडा २ ते १५ मधील देशी जाती, कमी खर्चात शेड, ब्रूडिंग, लसीकरण वेळापत्रक, १००–५०० कोंबड्यांचे नफा गणित, अझोला, हर्बल उपचार व इनक्युबेटर तंत्र अनलॉक करा.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <a
                  href={RAZORPAY_LINKS["app-monthly"]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl border-2 border-emerald bg-emerald/10 px-5 py-3.5 text-base font-bold text-emerald transition hover:bg-emerald/20"
                >
                  मासिक प्लॅन — ₹99 / महिना →
                </a>
                <a
                  href={RAZORPAY_LINKS.app}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl bg-emerald px-5 py-3.5 text-base font-bold text-emerald-foreground shadow-lg hover:opacity-90"
                >
                  ⭐ वार्षिक प्लॅन — ₹799 / वर्ष (ई-बुक मोफत) →
                </a>
              </div>
              <a
                href={RAZORPAY_LINKS.ebook}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-success px-6 py-3.5 text-lg font-bold text-primary-foreground shadow-lg hover:opacity-90"
              >
                <Lock className="size-5" aria-hidden="true" />
                <span>ई-बुक खरेदी करा — ₹99 →</span>
              </a>
              <button
                type="button"
                onClick={openUnlockPopup}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-primary bg-primary/10 px-6 py-3 text-base font-bold text-primary transition hover:bg-primary/20"
              >
                <KeyRound className="size-5" aria-hidden="true" />
                <span>पेमेंट केले आहे? ई-बुक अनलॉक करा (Unlock E-Book)</span>
              </button>
              <p className="mt-6 text-xs text-muted-foreground">{CONCLUSION_TITLE} व सर्व तक्ते अनलॉक केल्यानंतर उपलब्ध होतील — GavRan Farm</p>
            </div>
          </section>
        </>
      )}

      {buyProduct && <BuyModal product={buyProduct} onClose={() => setBuyProduct(null)} />}
      {unlockOpen && (
        <UnlockModal
          onClose={() => setUnlockOpen(false)}
          onOpenPayment={() => {
            setUnlockOpen(false);
            setBuyProduct(EBOOK);
          }}
        />
      )}
    </div>
  );
}
