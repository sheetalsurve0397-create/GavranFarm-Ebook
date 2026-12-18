import { CheckCircle2, Crown, MessageCircle, ShieldCheck } from "lucide-react";
import { BRAND } from "../content/ebook";
import { buildUnlockWhatsAppUrl, type EbookLicense } from "../hooks/use-ebook-unlock";

export function UnlockedBanner({
  license,
  showGreeting = true,
}: {
  license: EbookLicense;
  showGreeting?: boolean;
}) {
  const whatsappUrl = buildUnlockWhatsAppUrl(license);
  const licensedTo = license.mobile || license.email || license.paymentId;
  const isYearlyPro = license.planType === "yearly_pro";
  const readerName = license.name?.trim() || "GavRan वाचक";

  return (
    <div className="no-print mx-auto my-2 max-w-[210mm] px-2.5 sm:my-4 sm:px-4">
      <div className="rounded-2xl border-2 border-[#15803D] bg-[#ECFDF5] p-3 text-center text-[#133322] shadow-[0_12px_30px_-8px_rgba(19,51,34,0.16)] sm:p-5">
        {showGreeting && (
          <div className="mb-2.5 flex justify-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#15803D]/25 bg-white/85 px-3 py-1 text-xs font-bold text-[#14532D] shadow-xs">
              <Crown className="size-3.5 text-[#D97706]" aria-hidden="true" />
              <span>स्वागत आहे, {readerName} • PRO वाचक</span>
            </span>
          </div>
        )}
        <div className="inline-flex items-center justify-center gap-2 text-lg font-extrabold text-[#15803D] sm:text-xl">
          <CheckCircle2 className="size-6 shrink-0" aria-hidden="true" />
          <span>🎉 अभिनंदन! तुमचे संपूर्ण 15 धड्यांचे ई-बुक कायमचे अनलॉक झाले आहे.</span>
        </div>
        <p className="mt-2 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-lg border border-[#E5D9C3] bg-[#FAF7F0] px-3 py-1 text-xs font-semibold text-[#133322]">
          {isYearlyPro ? (
            <Crown className="size-3.5 text-[#D97706]" aria-hidden="true" />
          ) : (
            <ShieldCheck className="size-3.5 text-[#15803D]" aria-hidden="true" />
          )}
          <span>Licensed to: {licensedTo}</span>
          {license.name && <span>• {license.name}</span>}
          {license.email && license.mobile && <span>• {license.email}</span>}
          <span>
            • {isYearlyPro ? "PRO कोड" : "Payment ID"}: {license.paymentId}
          </span>
        </p>
        <div className="mt-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803D] px-5 py-2.5 text-sm font-bold text-white shadow transition hover:bg-[#133322] sm:text-base"
          >
            <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
            <span>नाव व मोबाईल नंबर WhatsApp ({BRAND.whatsapp}) वर पाठवा</span>
          </a>
        </div>
      </div>
    </div>
  );
}
