import { CheckCircle2, MessageCircle, ShieldCheck } from "lucide-react";
import { BRAND } from "../content/ebook";
import { buildUnlockWhatsAppUrl, type EbookLicense } from "../hooks/use-ebook-unlock";

export function UnlockedBanner({ license }: { license: EbookLicense }) {
  const whatsappUrl = buildUnlockWhatsAppUrl(license);

  return (
    <div className="no-print mx-auto my-4 max-w-[210mm] px-4">
      <div className="rounded-2xl border-2 border-[#15803D] bg-white p-5 text-center text-[#133322] shadow-[0_12px_30px_-8px_rgba(19,51,34,0.16)]">
        <div className="inline-flex items-center justify-center gap-2 text-lg font-extrabold text-[#15803D] sm:text-xl">
          <CheckCircle2 className="size-6 shrink-0" aria-hidden="true" />
          <span>अभिनंदन! तुमचे संपूर्ण ई-बुक (१ ते १५ धडे) अनलॉक झाले आहे</span>
        </div>
        <p className="mt-2 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-lg border border-[#E5D9C3] bg-[#FAF7F0] px-3 py-1 text-xs font-semibold text-[#133322]">
          <ShieldCheck className="size-3.5 text-[#15803D]" aria-hidden="true" />
          <span>Licensed to: {license.mobile}</span>
          {license.name && <span>• {license.name}</span>}
          <span>• Payment ID: {license.paymentId}</span>
        </p>
        <div className="mt-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#15803D] px-5 py-2.5 text-sm font-bold text-white shadow transition hover:bg-[#133322] sm:text-base"
          >
            <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
            <span>नाव, मोबाईल व Payment ID WhatsApp ({BRAND.whatsapp}) वर पाठवा</span>
          </a>
        </div>
      </div>
    </div>
  );
}
