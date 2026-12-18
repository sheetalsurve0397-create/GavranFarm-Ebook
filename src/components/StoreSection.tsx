import { Link } from "@tanstack/react-router";
import coverAsset from "../assets/file_0000000086908211a64ccbcdb0f72060.png";
import { RAZORPAY_LINKS, type Product } from "./BuyModal";
import { Reveal } from "./MotionEffects";

const EBOOK_POINTS = [
  "गावरान व सोनाली कोंबडीपालनाची शून्यापासून सुरुवात कशी करावी?",
  "10 अस्सल व सुधारित देशी जातींची अचूक ओळख व निवड",
  "कमी खर्चात शेड बांधणी, ब्रूडिंग व संपूर्ण लसीकरण वेळापत्रक",
  "अझोला व नैसर्गिक खाद्याद्वारे खाद्य खर्च 40% कमी करण्याचे तंत्र",
  "अंडी उबवणी, पिल्ले निर्मिती व 100–500 कोंबड्यांचे अचूक नफा-तोटा गणित",
  "थेट ग्राहक जोडणी, मार्केटिंग आणि शासकीय अनुदान/कर्ज माहिती",
];
const APP_POINTS = [
  "पक्षी, बॅच, मरतूक आणि रोजच्या अंड्यांची सोपी मराठी नोंद",
  "लसीकरण आणि खाद्याचे स्मार्ट रिमाइंडर्स (Alerts)",
  "100% अचूक नफा-तोटा आणि FCR रिपोर्ट्स",
  "वार्षिक प्लॅन (₹799) सोबत ₹99 चे संपूर्ण ई-बुक मोफत!",
];

export const EBOOK: Product = {
  id: "ebook",
  name: "गावरान कुक्कुटपालन ई-बुक (इन-ॲप ऑफलाइन आवृत्ती)",
  price: 99,
};
export const APP_PRO_YEARLY: Product = {
  id: "app",
  name: "GavRan Farm Smart App PRO (1 वर्ष + मोफत ई-बुक)",
  price: 799,
};
export const APP_PRO_MONTHLY: Product = {
  id: "app-monthly",
  name: "GavRan Farm Smart App PRO (मासिक प्लॅन)",
  price: 99,
};

function Checks({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-2">
      {items.map((t, idx) => (
        <li key={t}>
          <Reveal delayMs={idx * 65} className="flex gap-2 text-sm leading-relaxed">
            <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-success text-xs font-bold text-primary-foreground">
              ✓
            </span>
            <span>{t}</span>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

function Price({
  old,
  now,
  suffix,
  prefix,
  pill,
}: {
  old: number;
  now: number;
  suffix?: string;
  prefix?: string;
  pill: string;
}) {
  return (
    <div className="mt-5 flex flex-wrap items-baseline gap-3">
      <span className="text-lg text-muted-foreground line-through">₹{old}</span>
      <span className="text-4xl font-extrabold text-foreground">
        {prefix && <span className="text-xl font-bold">{prefix} </span>}₹{now}
        {suffix && <span className="text-base font-semibold"> {suffix}</span>}
      </span>
      <span className="rounded-full bg-success/15 px-3 py-1 text-xs font-bold text-success">
        {pill}
      </span>
    </div>
  );
}

export function StoreSection({
  onBuy: _onBuy,
  onUnlock: _onUnlock,
  unlocked = false,
}: {
  onBuy?: (p: Product) => void;
  onUnlock?: (() => void) | undefined;
  unlocked?: boolean;
}) {
  return (
    <section id="store" className="bg-[#F6F1E7] py-16">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal>
          <p className="text-center text-sm font-bold tracking-widest text-[#B45309]">
            GAVRAN FARM STORE
          </p>
          <h2 className="mt-1 text-center text-3xl font-extrabold text-[#133322] md:text-4xl">
            डिजिटल स्टोअर व फार्म अकॅडमी
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-[#3D5245]">
            शेतकऱ्यांसाठी शेतकऱ्यांनी बनवलेली — सोपी, मराठी, फायदेशीर साधने.
          </p>
        </Reveal>

        <div className="mt-10 space-y-10">
          <Reveal>
            <article className="relative grid gap-6 rounded-3xl border-2 border-[#E5D9C3] bg-white p-6 text-[#133322] shadow-[0_12px_34px_-10px_rgba(19,51,34,0.14)] transition-transform duration-300 ease-out hover:-translate-y-1 sm:grid-cols-[200px_minmax(0,1fr)] md:p-8">
              <div className="relative mx-auto w-44 sm:w-full">
                <span className="glow-gold absolute -top-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#F59E0B] px-3 py-1 text-xs font-extrabold text-[#133322]">
                  🔥 सर्वोत्तम विक्री (Best Seller)
                </span>
                <img
                  src={coverAsset}
                  alt="Gavran Farm ई-बुक कव्हर — देशी कोंबड्यांचे संगोपन"
                  width={1024}
                  height={1536}
                  loading="lazy"
                  className="animate-cover-float aspect-[2/3] w-full rounded-xl border border-[#E5D9C3] bg-white object-contain shadow-xl"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-xl font-extrabold leading-snug text-[#133322] md:text-2xl">
                  गावरान कुक्कुटपालन: शून्यापासून विक्रीपर्यंत{" "}
                </h3>
                <p className="mt-2 text-sm font-semibold text-[#4A5D52]">
                  प्रकाशक: GavRan Farm (
                  <a
                    href="https://gavranfarm.in"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer font-bold text-[#133322] underline-offset-4 transition hover:text-[#B45309] hover:underline"
                  >
                    gavranfarm.in
                  </a>
                  )
                </p>
                <span className="mt-3 inline-block rounded-full border border-[#E5D9C3] bg-[#FAF7F0] px-3 py-1 text-xs font-bold text-[#133322]">
                  📘 15 धड्यांची संपूर्ण मार्गदर्शिका (ऑफलाइन ॲप रीडर)
                </span>
                <p className="mt-4 font-bold text-[#133322]">या ई-बुकमध्ये काय शिकायला मिळेल?</p>
                <Checks items={EBOOK_POINTS} />
                {unlocked ? (
                  <div className="mt-5 space-y-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#15803D]/30 bg-[#ECFDF5] px-3.5 py-1 text-xs font-extrabold text-[#15803D]">
                      ✅ खरेदी केलेले (PRO अनलॉक)
                    </span>
                    <Link
                      to="/ebook-print"
                      className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#15803D] px-6 py-3.5 text-center text-base font-extrabold text-white shadow-lg transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#14532D] hover:shadow-xl sm:text-lg"
                    >
                      <span>📖 संपूर्ण ई-बुक वाचा (सर्व 15 धडे खुले)</span>
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1.5"
                      >
                        →
                      </span>
                    </Link>
                  </div>
                ) : (
                  <>
                    <Price old={199} now={99} prefix="फक्त" pill="50% OFF" />
                    <a
                      href={RAZORPAY_LINKS.ebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group cta-shimmer mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#D97706] px-6 py-3.5 text-lg font-extrabold text-[#133322] shadow-lg transition-all duration-200 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:shadow-xl active:scale-[0.99]"
                    >
                      <span>आत्ताच ₹99 मध्ये खरेदी करा (Buy Now)</span>
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1.5"
                      >
                        →
                      </span>
                    </a>
                    <Link
                      to="/ebook-print"
                      className="group mt-3 flex items-center justify-center gap-2 rounded-xl border border-[#E5D9C3] bg-[#FAF7F0] px-6 py-2.5 text-center font-bold text-[#133322] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D97706] hover:bg-[#F6F1E7] hover:shadow-sm"
                    >
                      <span>📘 ई-बुक वेबसाईट उघडा (धडा 1 मोफत वाचा)</span>
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1.5"
                      >
                        →
                      </span>
                    </Link>
                  </>
                )}
              </div>
            </article>
          </Reveal>

          <Reveal delayMs={110}>
            <div className="space-y-6">
              <div className="text-center">
                <span className="inline-block rounded-full bg-[#133322] px-3.5 py-1 text-xs font-bold text-[#F59E0B]">
                  ⭐ स्मार्ट फार्म ट्रॅकर PRO
                </span>
                <h3 className="mt-3 text-2xl font-extrabold leading-snug text-[#133322] md:text-3xl">
                  GavRan Farm Smart App PRO{" "}
                  <span className="block text-base font-semibold text-[#3D5245]">
                    संपूर्ण फार्म व्यवस्थापन
                  </span>
                </h3>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {/* 1) Monthly PRO Plan */}
                <article className="flex h-full flex-col rounded-3xl border border-[#F59E0B]/40 bg-gradient-to-br from-[#133322] to-[#19442E] p-6 text-white shadow-[0_14px_34px_-10px_rgba(19,51,34,0.35)] transition-transform duration-300 ease-out hover:-translate-y-1 md:p-8">
                  <span className="self-start rounded-full border border-[#FDE047]/40 bg-white/10 px-3 py-1 text-xs font-bold text-[#FDE047]">
                    लवचिक मासिक प्लॅन
                  </span>
                  <h4 className="mt-4 text-xl font-extrabold text-white md:text-2xl">
                    मासिक PRO प्लॅन
                  </h4>
                  <p className="mt-1 text-sm font-medium text-white/80">
                    GavRan Farm Smart App PRO — संपूर्ण फार्म व्यवस्थापन
                  </p>

                  <div className="mt-5 flex items-baseline gap-2">
                    <span className="text-4xl font-extrabold text-[#FDE047]">₹99</span>
                    <span className="text-base font-semibold text-white/85">/ महिना</span>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {APP_POINTS.slice(0, 3).map((t) => (
                      <li key={t} className="flex gap-2.5 text-sm leading-relaxed text-white/95">
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#F59E0B]/20 text-xs font-bold text-[#FDE047] ring-1 ring-[#F59E0B]/45">
                          ✓
                        </span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <a
                      href={RAZORPAY_LINKS["app-monthly"]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#F59E0B]/80 bg-white/10 px-6 py-3.5 text-base font-bold text-white shadow-md transition-all duration-200 ease-out hover:-translate-y-1 hover:bg-[#F59E0B] hover:text-[#133322] hover:shadow-xl active:scale-[0.99]"
                    >
                      <span>मासिक PRO प्लॅन (₹99 / महिना)</span>
                      <span
                        aria-hidden="true"
                        className="inline-block text-[#FDE047] transition-transform duration-200 ease-out group-hover:translate-x-1.5 group-hover:text-[#133322]"
                      >
                        →
                      </span>
                    </a>
                  </div>
                </article>

                {/* 2) Yearly PRO Plan (Combo) */}
                <article className="relative flex h-full flex-col rounded-3xl border-2 border-[#F59E0B] bg-gradient-to-br from-[#0E281B] via-[#133322] to-[#1A4B32] p-6 text-white shadow-[0_18px_42px_-10px_rgba(245,158,11,0.35)] ring-1 ring-[#FDE047]/35 transition-transform duration-300 ease-out hover:-translate-y-1 md:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="glow-gold rounded-full bg-gradient-to-r from-[#F59E0B] to-[#FDE047] px-3.5 py-1 text-xs font-extrabold text-[#133322]">
                      सर्वोत्तम ऑफर (Combo)
                    </span>
                    <span className="rounded-full border border-[#FDE047]/40 bg-[#F59E0B]/15 px-3 py-1 text-xs font-bold text-[#FDE047]">
                      मोफत ई-बुकसह
                    </span>
                  </div>

                  <h4 className="mt-4 text-xl font-extrabold text-white md:text-2xl">
                    वार्षिक PRO प्लॅन
                  </h4>
                  <p className="mt-1 text-sm font-medium text-white/80">
                    GavRan Farm Smart App PRO — संपूर्ण फार्म व्यवस्थापन
                  </p>

                  <div className="mt-5 flex flex-wrap items-baseline gap-3">
                    <span className="text-lg font-semibold text-white/60 line-through">₹999</span>
                    <span className="text-4xl font-extrabold text-[#FDE047]">₹799</span>
                    <span className="text-base font-semibold text-white/85">/ वर्ष</span>
                  </div>

                  <div className="mt-4 rounded-2xl border-2 border-[#F59E0B] bg-gradient-to-r from-[#F59E0B]/25 to-[#FDE047]/15 px-4 py-3 text-sm font-extrabold text-[#FDE047] shadow-inner">
                    🎁 मोफत बोनस समाविष्ट: ₹99 चे ई-बुक मोफत!
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {APP_POINTS.map((t) => (
                      <li key={t} className="flex gap-2.5 text-sm leading-relaxed text-white/95">
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#F59E0B] text-xs font-extrabold text-[#133322]">
                          ✓
                        </span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <a
                      href={RAZORPAY_LINKS.app}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group cta-shimmer flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#D97706] px-6 py-3.5 text-lg font-extrabold text-[#133322] shadow-lg transition-all duration-200 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:shadow-xl active:scale-[0.99]"
                    >
                      <span>वार्षिक PRO घ्या (₹799 + मोफत ई-बुक)</span>
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1.5"
                      >
                        →
                      </span>
                    </a>
                  </div>
                </article>
              </div>

              <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                <a
                  href="https://gavranfarm.in/#plans"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer text-sm font-bold text-[#133322] underline-offset-4 transition hover:text-[#B45309] hover:underline"
                >
                  PRO सदस्यत्व प्लॅन्स पहा (gavranfarm.in/#plans) ↗
                </a>
                <Link
                  to="/demo"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl border border-[#E5D9C3] bg-white px-6 py-2.5 text-center text-sm font-bold text-[#133322] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D97706] hover:bg-[#FAF7F0] hover:shadow-sm"
                >
                  <span>6-पायऱ्यांचा मोफत डेमो पहा</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1.5"
                  >
                    →
                  </span>
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
        <p className="mt-6 text-center text-sm font-medium text-[#3D5245]">
          🔒 सुरक्षित UPI पेमेंट • 📲 WhatsApp वर त्वरित सपोर्ट
        </p>
      </div>
    </section>
  );
}
