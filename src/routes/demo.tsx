import { createFileRoute, Link } from "@tanstack/react-router";
import { RAZORPAY_LINKS } from "../components/BuyModal";
import { Reveal } from "../components/MotionEffects";

export const Route = createFileRoute("/demo")({
  head: () => ({
    meta: [
      { title: "Smart App PRO मोफत डेमो | GavRan Farm" },
      { name: "description", content: "GavRan Farm Smart App PRO चा 6 पायऱ्यांचा मोफत डेमो." },
      { property: "og:title", content: "Smart App PRO डेमो | GavRan Farm" },
      { property: "og:description", content: "6 सोप्या पायऱ्यांत फार्म व्यवस्थापन." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Demo,
});

const STEPS = [
  ["फार्म प्रोफाइल तयार करा", "फार्मचे नाव, ठिकाण आणि शेडची माहिती मराठीत भरा."],
  ["नवीन बॅच जोडा", "पिल्लांची जात, संख्या आणि आणल्याची तारीख नोंदवा."],
  ["रोजची नोंद", "मरतूक, खाद्य आणि अंड्यांची रोजची नोंद काही सेकंदांत."],
  ["लसीकरण रिमाइंडर", "बॅचच्या वयानुसार लसीकरणाची आठवण आपोआप मिळते."],
  ["खर्च व विक्री", "खाद्य, औषध खर्च आणि पक्षी/अंडी विक्रीची नोंद."],
  ["नफा-तोटा व FCR रिपोर्ट", "प्रत्येक बॅचचा नफा आणि FCR एका क्लिकवर पहा."],
];

function Demo() {
  return (
    <main className="min-h-screen bg-[#FAF7F0] font-marathi text-[#133322]">
      <div className="mx-auto max-w-3xl px-4 py-10">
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
        <div>
          <span className="mt-6 inline-block rounded-full bg-[#133322] px-3 py-1 text-xs font-bold text-[#F59E0B]">
            ⭐ स्मार्ट फार्म ट्रॅकर PRO
          </span>
        </div>
        <h1 className="mt-3 text-3xl font-extrabold text-[#133322]">6-पायऱ्यांचा मोफत डेमो</h1>
        <ol className="mt-8 space-y-4">
          {STEPS.map(([t, d], i) => (
            <li key={t}>
              <Reveal delayMs={i * 60}>
                <div className="flex gap-4 rounded-2xl border border-[#E5D9C3] bg-white p-5 shadow-[0_6px_20px_-6px_rgba(19,51,34,0.1)] transition-all duration-200 ease-out hover:-translate-y-1 hover:border-[#D97706] hover:shadow-md">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#133322] text-lg font-bold text-[#F59E0B]">
                    {i + 1}
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-bold text-[#133322]">{t}</h2>
                    <p className="text-sm text-[#4A5D52]">{d}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
        <Reveal>
          <section className="mt-10 rounded-2xl border-2 border-[#E5D9C3] bg-white p-6 text-center shadow-[0_12px_30px_-10px_rgba(19,51,34,0.14)]">
            <p className="text-lg font-extrabold text-[#133322]">
              PRO सदस्यत्व घ्या — ₹99/महिना किंवा ₹799/वर्ष (वार्षिक प्लॅनसोबत ₹99 चे ई-बुक मोफत!)
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <a
                href={RAZORPAY_LINKS["app-monthly"]}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-1.5 rounded-xl border-2 border-[#E5D9C3] bg-[#FAF7F0] px-5 py-3.5 text-base font-bold text-[#133322] transition-all duration-200 ease-out hover:-translate-y-1 hover:border-[#D97706] hover:bg-[#F6F1E7] hover:shadow-md"
              >
                <span>मासिक प्लॅन — ₹99 / महिना</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1.5"
                >
                  →
                </span>
              </a>
              <a
                href={RAZORPAY_LINKS.app}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#133322] px-5 py-3.5 text-base font-bold text-white shadow-md transition-all duration-200 ease-out hover:-translate-y-1 hover:bg-[#19432C] hover:shadow-xl"
              >
                <span>⭐ वार्षिक प्लॅन — ₹799 / वर्ष (ई-बुक मोफत)</span>
                <span
                  aria-hidden="true"
                  className="inline-block text-[#F59E0B] transition-transform duration-200 ease-out group-hover:translate-x-1.5"
                >
                  →
                </span>
              </a>
            </div>
            <a
              href={RAZORPAY_LINKS.ebook}
              target="_blank"
              rel="noopener noreferrer"
              className="group cta-shimmer mt-3 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#D97706] px-5 py-3.5 text-base font-extrabold text-[#133322] shadow-md transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-xl"
            >
              <span>📘 ई-बुक खरेदी करा — ₹99</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1.5"
              >
                →
              </span>
            </a>
            <a
              href="https://gavranfarm.in/#plans"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block cursor-pointer text-xs font-bold text-[#133322] underline-offset-4 transition hover:text-[#B45309] hover:underline"
            >
              सर्व PRO प्लॅन्स मुख्य वेबसाईटवर पहा (gavranfarm.in/#plans) ↗
            </a>
          </section>
        </Reveal>
      </div>
    </main>
  );
}
