import { CheckCircle2, KeyRound, Lock, MessageCircle, ShieldAlert } from "lucide-react";
import { useState, type FormEvent } from "react";
import { BRAND } from "../content/ebook";
import { buildUnlockWhatsAppUrl, useEbookUnlock, type EbookLicense } from "../hooks/use-ebook-unlock";

export function UnlockModal({
  onClose,
  onOpenPayment,
}: {
  onClose: () => void;
  onOpenPayment?: () => void;
}) {
  const { unlockEbook } = useEbookUnlock();
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [paymentId, setPaymentId] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [unlockedLicense, setUnlockedLicense] = useState<EbookLicense | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = unlockEbook({ name, mobile, paymentId });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setError(null);
    setUnlockedLicense(result.license);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="ई-बुक अनलॉक करा (Unlock E-Book)"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-card p-6 font-marathi shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {unlockedLicense ? (
          <div className="text-center">
            <div className="mx-auto mb-3 flex size-14 items-center justify-center rounded-full bg-success/15 text-success">
              <CheckCircle2 className="size-8" aria-hidden="true" />
            </div>
            <h2 className="text-xl font-extrabold text-success">
              ई-बुक यशस्वीरित्या अनलॉक झाले!
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              धडा १ ते १५ तुमच्या या डिव्हाइसवर कायमस्वरूपी सेव्ह झाले आहेत.
            </p>
            <div className="mt-3 rounded-xl border border-success/30 bg-success/10 p-3 text-left text-xs font-semibold text-foreground">
              <p>Licensed to: {unlockedLicense.mobile}</p>
              {unlockedLicense.name && <p className="mt-0.5">नाव: {unlockedLicense.name}</p>}
              <p className="mt-0.5">Payment ID: {unlockedLicense.paymentId}</p>
            </div>
            <a
              href={buildUnlockWhatsAppUrl(unlockedLicense)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-success px-4 py-3 text-sm font-bold text-primary-foreground shadow-lg transition hover:opacity-90"
            >
              <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
              <span>नाव, मोबाईल व Payment ID WhatsApp ({BRAND.whatsapp}) वर पाठवा</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="mt-3 w-full rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition hover:opacity-90"
            >
              धडा २ ते १५ वाचा →
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
              <KeyRound className="size-4" aria-hidden="true" />
              <span>पेमेंटनंतर सुरक्षित अनलॉक</span>
            </div>
            <h2 className="mt-1 text-xl font-extrabold text-primary">
              ई-बुक अनलॉक करा (Unlock E-Book)
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              ₹९९ पेमेंट केल्यानंतर Razorpay पावतीवरील <strong className="text-foreground">Payment ID</strong> आणि तुमचा{" "}
              <strong className="text-foreground">१० अंकी मोबाईल नंबर</strong> टाकून धडा २ ते १५ अनलॉक करा.
            </p>

            <form noValidate onSubmit={handleSubmit} className="mt-4 space-y-3">
              <label className="block text-sm font-semibold text-foreground">
                तुमचे नाव (Name)
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="तुमचे पूर्ण नाव लिहा (उदा. रमेश पाटील)"
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm font-normal focus:border-primary focus:outline-none"
                />
              </label>

              <label className="block text-sm font-semibold text-foreground">
                १० अंकी मोबाईल नंबर *
                <input
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                  placeholder="उदा. 9876543210"
                  required
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm font-normal focus:border-primary focus:outline-none"
                />
              </label>

              <label className="block text-sm font-semibold text-foreground">
                Razorpay Payment ID *
                <input
                  type="text"
                  value={paymentId}
                  onChange={(e) => setPaymentId(e.target.value)}
                  placeholder="उदा. pay_Q1x2Y3z4A5b6C7"
                  required
                  className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 font-mono text-sm font-normal focus:border-primary focus:outline-none"
                />
                <span className="mt-1 block text-[11px] font-normal text-muted-foreground">
                  पावतीवरील &apos;pay_&apos; ने सुरू होणारा किंवा किमान ८ अक्षरांचा Payment ID टाका.
                </span>
              </label>

              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/10 p-2.5 text-xs font-semibold text-destructive"
                >
                  <ShieldAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-success px-4 py-3 text-base font-bold text-primary-foreground shadow-lg transition hover:opacity-90"
              >
                <KeyRound className="size-4 shrink-0" aria-hidden="true" />
                <span>ई-बुक अनलॉक करा (Unlock E-Book)</span>
              </button>
            </form>

            {onOpenPayment && (
              <button
                type="button"
                onClick={onOpenPayment}
                className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-primary/30 bg-primary/5 px-3 py-2 text-xs font-bold text-primary transition hover:bg-primary/10"
              >
                <Lock className="size-3.5 shrink-0" aria-hidden="true" />
                <span>पेमेंट बाकी आहे? आधी ₹९९ पेमेंट करा →</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              className="mt-3 w-full text-sm text-muted-foreground underline"
            >
              बंद करा
            </button>
          </>
        )}
      </div>
    </div>
  );
}
