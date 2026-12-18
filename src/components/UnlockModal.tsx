import { CheckCircle2, Crown, KeyRound, Lock, MessageCircle, ShieldAlert } from "lucide-react";
import { useState, type FormEvent } from "react";
import { BRAND } from "../content/ebook";
import {
  buildUnlockWhatsAppUrl,
  useEbookUnlock,
  type EbookLicense,
} from "../hooks/use-ebook-unlock";
import { RAZORPAY_LINKS } from "./BuyModal";

type UnlockMode = "ebook" | "yearly_pro";

export function UnlockModal({
  onClose,
  onOpenPayment,
  blockedDirectUnlock = false,
}: {
  onClose: () => void;
  onOpenPayment?: () => void;
  blockedDirectUnlock?: boolean;
}) {
  const { unlockEbook, unlockWithYearlyPro } = useEbookUnlock();
  const [mode, setMode] = useState<UnlockMode>("ebook");

  // ₹99 E-book buyer state
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [paymentId, setPaymentId] = useState("");

  // ₹799 Yearly PRO user state
  const [proMobile, setProMobile] = useState("");
  const [proEmail, setProEmail] = useState("");
  const [proCode, setProCode] = useState("");
  const [verifyingPro, setVerifyingPro] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [unlockedLicense, setUnlockedLicense] = useState<EbookLicense | null>(null);

  const handleModeSwitch = (nextMode: UnlockMode) => {
    setMode(nextMode);
    setError(null);
  };

  const handleEbookSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = unlockEbook({ name, mobile, paymentId });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setError(null);
    setUnlockedLicense(result.license);
  };

  const handleProSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setVerifyingPro(true);
    try {
      const result = await unlockWithYearlyPro({
        mobile: proMobile,
        email: proEmail,
        proCode,
      });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setUnlockedLicense(result.license);
    } finally {
      setVerifyingPro(false);
    }
  };

  const licensedLabel = unlockedLicense
    ? unlockedLicense.mobile || unlockedLicense.email || unlockedLicense.paymentId
    : "";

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
              {unlockedLicense.planType === "yearly_pro"
                ? "वार्षिक PRO द्वारे ई-बुक मोफत अनलॉक झाले!"
                : "ई-बुक यशस्वीरित्या अनलॉक झाले!"}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              धडा 1 ते 15 तुमच्या या डिव्हाइसवर कायमस्वरूपी सेव्ह झाले आहेत.
            </p>
            <div className="mt-3 rounded-xl border border-success/30 bg-success/10 p-3 text-left text-xs font-semibold text-foreground">
              {unlockedLicense.planType === "yearly_pro" && (
                <p className="mb-1 inline-flex items-center gap-1 rounded bg-primary/10 px-2 py-0.5 text-[11px] font-bold text-primary">
                  <Crown className="size-3" aria-hidden="true" />
                  ₹799 वार्षिक PRO प्लॅन — मोफत ई-बुक ॲक्सेस
                </p>
              )}
              <p>Licensed to: {licensedLabel}</p>
              {unlockedLicense.name && <p className="mt-0.5">नाव: {unlockedLicense.name}</p>}
              {unlockedLicense.email && <p className="mt-0.5">ईमेल: {unlockedLicense.email}</p>}
              {unlockedLicense.planType === "yearly_pro" ? (
                <p className="mt-0.5">PRO कोड: {unlockedLicense.paymentId}</p>
              ) : (
                unlockedLicense.paymentId && (
                  <p className="mt-0.5">Payment ID: {unlockedLicense.paymentId}</p>
                )
              )}
            </div>
            <a
              href={buildUnlockWhatsAppUrl(unlockedLicense)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-success px-4 py-3 text-sm font-bold text-primary-foreground shadow-lg transition hover:opacity-90"
            >
              <MessageCircle className="size-4 shrink-0" aria-hidden="true" />
              <span>नाव व मोबाईल WhatsApp ({BRAND.whatsapp}) वर पाठवा</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              className="mt-3 w-full rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition hover:opacity-90"
            >
              धडा 2 ते 15 वाचा →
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

            <div
              className="mt-3 grid grid-cols-2 gap-1.5 rounded-xl border border-border bg-secondary p-1"
              role="tablist"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === "ebook"}
                onClick={() => handleModeSwitch("ebook")}
                className={`rounded-lg px-2.5 py-2 text-xs font-bold transition ${
                  mode === "ebook"
                    ? "bg-card text-primary shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                📘 ₹99 ई-बुक पेमेंट
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === "yearly_pro"}
                onClick={() => handleModeSwitch("yearly_pro")}
                className={`inline-flex items-center justify-center gap-1 rounded-lg px-2.5 py-2 text-xs font-bold transition ${
                  mode === "yearly_pro"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Crown className="size-3.5 shrink-0" aria-hidden="true" />
                <span>₹799 वार्षिक PRO (मोफत)</span>
              </button>
            </div>

            {mode === "ebook" ? (
              <>
                {blockedDirectUnlock && (
                  <div
                    role="note"
                    className="mt-3 flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 p-2.5 text-xs font-semibold text-amber-900"
                  >
                    <ShieldAlert
                      className="mt-0.5 size-4 shrink-0 text-amber-700"
                      aria-hidden="true"
                    />
                    <span>
                      पेमेंट पूर्ण झाल्यावर तुमच्या पावतीवर किंवा SMS/ईमेलवर आलेला Razorpay Payment ID
                      (pay_...) टाकून सर्व 15 धडे लगेच अनलॉक करा.
                    </span>
                  </div>
                )}

                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  पेमेंट पूर्ण झाल्यानंतर तुमचे <strong className="text-foreground">पूर्ण नाव</strong>,{" "}
                  <strong className="text-foreground">10 अंकी मोबाईल नंबर</strong> आणि{" "}
                  <strong className="text-foreground">Razorpay Payment ID (pay_...)</strong> टाकून
                  सर्व 15 धडे कायमचे अनलॉक करा.
                </p>

                <form noValidate onSubmit={handleEbookSubmit} className="mt-3.5 space-y-3">
                  <label className="block text-sm font-semibold text-foreground">
                    पूर्ण नाव (Full Name) *
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="तुमचे पूर्ण नाव लिहा (उदा. रमेश पाटील)"
                      required
                      className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm font-normal focus:border-primary focus:outline-none"
                    />
                  </label>

                  <label className="block text-sm font-semibold text-foreground">
                    10 अंकी मोबाईल नंबर *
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
                    Razorpay Payment ID (pay_...) *
                    <input
                      type="text"
                      value={paymentId}
                      onChange={(e) => setPaymentId(e.target.value)}
                      placeholder="उदा. pay_Q1xYz9AbCdEf12"
                      required
                      className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 font-mono text-sm font-normal focus:border-primary focus:outline-none"
                    />
                    <span className="mt-1 block text-[11px] font-normal text-muted-foreground">
                      Razorpay पावती / ईमेल / SMS मधील pay_ ने सुरू होणारा Payment ID टाका.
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

                {onOpenPayment ? (
                  <button
                    type="button"
                    onClick={onOpenPayment}
                    className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-primary/30 bg-primary/5 px-3 py-2 text-xs font-bold text-primary transition hover:bg-primary/10"
                  >
                    <Lock className="size-3.5 shrink-0" aria-hidden="true" />
                    <span>पेमेंट बाकी आहे? आधी ₹99 पेमेंट करा →</span>
                  </button>
                ) : (
                  <a
                    href={RAZORPAY_LINKS.ebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-primary/30 bg-primary/5 px-3 py-2 text-xs font-bold text-primary transition hover:bg-primary/10"
                  >
                    <Lock className="size-3.5 shrink-0" aria-hidden="true" />
                    <span>पेमेंट बाकी आहे? आधी ₹99 पेमेंट करा →</span>
                  </a>
                )}
              </>
            ) : (
              <>
                <div className="mt-3 rounded-xl border border-primary/20 bg-primary/5 p-3 text-xs leading-relaxed text-foreground">
                  <p className="font-bold text-primary">
                    ⭐ app.gavranfarm.in ₹799 वार्षिक PRO सदस्य:
                  </p>
                  <p className="mt-1 text-muted-foreground">
                    तुम्ही ₹799 वार्षिक PRO प्लॅन घेतलेला असल्यास तुम्हाला हे संपूर्ण ई-बुक{" "}
                    <strong className="text-foreground">100% मोफत</strong> आहे. नोंदणीकृत मोबाईल नंबर,
                    ईमेल किंवा PRO अनलॉक कोड टाका.
                  </p>
                </div>

                <form noValidate onSubmit={handleProSubmit} className="mt-3.5 space-y-3">
                  <label className="block text-sm font-semibold text-foreground">
                    नोंदणीकृत मोबाईल नंबर (Registered Mobile)
                    <input
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={proMobile}
                      onChange={(e) => setProMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                      placeholder="उदा. 9876543210"
                      className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm font-normal focus:border-primary focus:outline-none"
                    />
                  </label>

                  <label className="block text-sm font-semibold text-foreground">
                    नोंदणीकृत ईमेल (Registered Email)
                    <input
                      type="email"
                      value={proEmail}
                      onChange={(e) => setProEmail(e.target.value)}
                      placeholder="उदा. farmer@gmail.com"
                      className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm font-normal focus:border-primary focus:outline-none"
                    />
                  </label>

                  <label className="block text-sm font-semibold text-foreground">
                    वार्षिक PRO अनलॉक कोड (PRO Code)
                    <input
                      type="text"
                      value={proCode}
                      onChange={(e) => setProCode(e.target.value)}
                      placeholder="उदा. PRO9630"
                      className="mt-1 w-full rounded-lg border border-input bg-background px-3 py-2 font-mono text-sm font-normal focus:border-primary focus:outline-none"
                    />
                    <span className="mt-1 block text-[11px] font-normal text-muted-foreground">
                      app.gavranfarm.in मधील तुमचा वार्षिक PRO कोड (PRO...) टाका.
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
                    disabled={verifyingPro}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-base font-bold text-primary-foreground shadow-lg transition hover:opacity-90 disabled:opacity-60"
                  >
                    <Crown className="size-4 shrink-0 text-gold" aria-hidden="true" />
                    <span>{verifyingPro ? "पडताळणी सुरू आहे..." : "PRO प्लॅनद्वारे मोफत अनलॉक करा"}</span>
                  </button>
                </form>

                <a
                  href={RAZORPAY_LINKS.app}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-primary/30 bg-primary/5 px-3 py-2 text-xs font-bold text-primary transition hover:bg-primary/10"
                >
                  <Crown className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>वार्षिक PRO प्लॅन घ्या (₹799 + मोफत ई-बुक) →</span>
                </a>
              </>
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
