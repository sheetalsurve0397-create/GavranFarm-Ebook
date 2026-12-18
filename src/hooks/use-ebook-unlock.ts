import { useCallback, useEffect, useState } from "react";
import { BRAND } from "../content/ebook";

export const EBOOK_LICENSE_STORAGE_KEY = "gavranfarm_ebook_license";
export const GAVRAN_UNLOCKED_KEY = "gavran_ebook_unlocked";
export const CUSTOMER_NAME_STORAGE_KEY = "gavran_customer_name";
export const CUSTOMER_MOBILE_STORAGE_KEY = "gavran_customer_mobile";
export const PENDING_ACTIVATION_KEY = "pendingActivation";
export const PENDING_ACTIVATION_PLAN_KEY = "pendingActivationPlan";
export const MANUAL_UNLOCK_PROMPT_KEY = "manualUnlockPrompt";
export const APP_PRO_STORAGE_KEY = "gavranfarm:pro:v1";
const LEGACY_UNLOCK_STORAGE_KEY = "gavranfarm_ebook_unlocked";
const LICENSE_EVENT = "gavranfarm:license-updated";

export type EbookLicense = {
  name: string;
  mobile: string;
  email?: string | undefined;
  paymentId: string;
  planType?: "ebook" | "yearly_pro" | undefined;
  unlockedAt: string;
};

export function normalizeMobile(raw: string): string {
  return raw.replace(/[\s-]/g, "").trim();
}

export function isValidMobile(raw: string): boolean {
  return /^\d{10}$/.test(normalizeMobile(raw));
}

export function isValidEmail(raw: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw.trim());
}

export function computeYearlyProCode(mobile: string): string {
  const normalized = normalizeMobile(mobile);
  const last4 = Number.parseInt(normalized.slice(-4), 10);
  return `PRO${last4 * 3}`;
}

export function isMonthlyProCode(raw: string): boolean {
  return /^GF\d+$/i.test(raw.trim());
}

export function isValidYearlyProCode(raw: string): boolean {
  const match = /^PRO(\d{1,6})$/i.exec(raw.trim());
  if (!match) return false;
  const num = Number.parseInt(match[1] ?? "", 10);
  return Number.isFinite(num) && num >= 0 && num <= 29997 && num % 3 === 0;
}

export function isValidRazorpayPaymentId(raw: string): boolean {
  return /^pay_[A-Za-z0-9]{6,}$/.test(raw.trim());
}

export function isValidPaymentId(raw: string): boolean {
  const id = raw.trim();
  if (!/^[A-Za-z0-9_-]+$/.test(id)) return false;
  if (isValidRazorpayPaymentId(id)) return true;
  return id.length >= 8;
}

export function isRazorpayReferrer(
  referrer = typeof document !== "undefined" ? document.referrer : "",
): boolean {
  if (typeof referrer !== "string" || !referrer.trim()) return false;
  try {
    const parsed = new URL(referrer);
    const host = parsed.hostname.toLowerCase();
    return (
      host === "razorpay.com" ||
      host.endsWith(".razorpay.com") ||
      host === "rzp.io" ||
      host.endsWith(".rzp.io")
    );
  } catch {
    return /razorpay\.com|rzp\.io/i.test(referrer);
  }
}

export function validateLicenseRecord(data: unknown): EbookLicense | null {
  if (!data || typeof data !== "object") return null;
  const record = data as Partial<EbookLicense>;

  const mobile = typeof record.mobile === "string" ? normalizeMobile(record.mobile) : "";
  const email = typeof record.email === "string" ? record.email.trim().toLowerCase() : "";
  const isYearlyPro = record.planType === "yearly_pro";

  if (isYearlyPro) {
    const isUrlPro799 =
      typeof record.paymentId === "string" && record.paymentId.trim() === "PRO799";
    if (!isValidMobile(mobile) && !isValidEmail(email) && !isUrlPro799) return null;
    if (typeof record.paymentId !== "string" || !record.paymentId.trim()) return null;
    return {
      name: typeof record.name === "string" ? record.name.trim() : "",
      mobile: isValidMobile(mobile) ? mobile : "",
      email: isValidEmail(email) ? email : undefined,
      paymentId: record.paymentId.trim(),
      planType: "yearly_pro",
      unlockedAt: typeof record.unlockedAt === "string" ? record.unlockedAt : "",
    };
  }

  const isUrlEbook99 =
    record.planType === "ebook" &&
    typeof record.paymentId === "string" &&
    record.paymentId.trim() === "EBOOK99";

  if (!isUrlEbook99) {
    if (typeof record.mobile !== "string" || !isValidMobile(record.mobile)) return null;
    if (typeof record.paymentId !== "string" || !isValidPaymentId(record.paymentId)) return null;
  }
  if (typeof record.paymentId !== "string") return null;

  return {
    name: typeof record.name === "string" ? record.name.trim() : "",
    mobile: isValidMobile(mobile) ? mobile : "",
    email: isValidEmail(email) ? email : undefined,
    paymentId: record.paymentId.trim(),
    planType: record.planType === "ebook" ? "ebook" : undefined,
    unlockedAt: typeof record.unlockedAt === "string" ? record.unlockedAt : "",
  };
}

function readActiveAppYearlyProLicense(): EbookLicense | null {
  try {
    const raw = window.localStorage.getItem(APP_PRO_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as {
      plan?: string;
      code?: string;
      mobile?: string;
      email?: string;
      name?: string;
      ebookUnlocked?: boolean;
      expiresAt?: string;
      activatedAt?: string;
    };
    if (parsed.plan !== "yearly") return null;
    if (parsed.ebookUnlocked === false) return null;
    if (typeof parsed.expiresAt === "string") {
      const exp = Date.parse(parsed.expiresAt);
      if (Number.isFinite(exp) && exp <= Date.now()) return null;
    }

    const mobile =
      typeof parsed.mobile === "string" && isValidMobile(parsed.mobile)
        ? normalizeMobile(parsed.mobile)
        : "";
    const email =
      typeof parsed.email === "string" && isValidEmail(parsed.email)
        ? parsed.email.trim().toLowerCase()
        : undefined;
    const code =
      typeof parsed.code === "string" && parsed.code.trim() ? parsed.code.trim() : "YEARLY-PRO";

    if (!mobile && !email && !code) return null;

    return {
      name: typeof parsed.name === "string" ? parsed.name.trim() : "Yearly PRO Member",
      mobile,
      email,
      paymentId: code,
      planType: "yearly_pro",
      unlockedAt:
        typeof parsed.activatedAt === "string" ? parsed.activatedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function readStoredLicense(): EbookLicense | null {
  try {
    window.localStorage.removeItem(LEGACY_UNLOCK_STORAGE_KEY);
    const raw = window.localStorage.getItem(EBOOK_LICENSE_STORAGE_KEY);
    if (raw) {
      const valid = validateLicenseRecord(JSON.parse(raw));
      if (valid) return valid;
    }
    if (window.localStorage.getItem(GAVRAN_UNLOCKED_KEY) === "true") {
      const savedName =
        window.localStorage.getItem(CUSTOMER_NAME_STORAGE_KEY)?.trim() || "PRO वाचक";
      const savedMobile = window.localStorage.getItem(CUSTOMER_MOBILE_STORAGE_KEY)?.trim() || "";
      return {
        name: savedName,
        mobile: isValidMobile(savedMobile) ? normalizeMobile(savedMobile) : "",
        paymentId: "PRO799",
        planType: "yearly_pro",
        unlockedAt: "",
      };
    }
    return readActiveAppYearlyProLicense();
  } catch {
    return null;
  }
}

export function buildUnlockWhatsAppUrl(license: EbookLicense): string {
  const header =
    license.planType === "yearly_pro"
      ? "मी ₹799 वार्षिक PRO प्लॅनद्वारे मोफत गावरान कुक्कुटपालन ई-बुक अनलॉक केले आहे."
      : "मी ₹99 चे गावरान कुक्कुटपालन ई-बुक अनलॉक केले आहे.";

  const lines = ["नमस्कार GavRan Farm Team,", header, `नाव: ${license.name || "नमूद केलेले नाही"}`];
  if (license.mobile) lines.push(`मोबाईल नंबर: ${license.mobile}`);
  if (license.email) lines.push(`ईमेल: ${license.email}`);
  if (license.planType === "yearly_pro" && license.paymentId) {
    lines.push(`PRO कोड: ${license.paymentId}`);
  } else if (license.paymentId && isValidRazorpayPaymentId(license.paymentId)) {
    lines.push(`Payment ID: ${license.paymentId}`);
  }

  return `https://wa.me/${BRAND.waNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export type UnlockResult = { ok: true; license: EbookLicense } | { ok: false; error: string };

function saveLicense(nextLicense: EbookLicense): UnlockResult {
  try {
    window.localStorage.setItem(GAVRAN_UNLOCKED_KEY, "true");
    if (nextLicense.name) {
      window.localStorage.setItem(CUSTOMER_NAME_STORAGE_KEY, nextLicense.name);
    }
    if (nextLicense.mobile) {
      window.localStorage.setItem(CUSTOMER_MOBILE_STORAGE_KEY, nextLicense.mobile);
    }
    window.localStorage.setItem(EBOOK_LICENSE_STORAGE_KEY, JSON.stringify(nextLicense));
    window.localStorage.removeItem(LEGACY_UNLOCK_STORAGE_KEY);
    window.sessionStorage.removeItem(PENDING_ACTIVATION_KEY);
    window.sessionStorage.removeItem(PENDING_ACTIVATION_PLAN_KEY);
    window.sessionStorage.removeItem(MANUAL_UNLOCK_PROMPT_KEY);
  } catch {
    return { ok: false, error: "ब्राउझर स्टोरेज उपलब्ध नाही. कृपया नॉर्मल मोडमध्ये प्रयत्न करा." };
  }
  window.dispatchEvent(new Event(LICENSE_EVENT));
  return { ok: true, license: nextLicense };
}

function verifyYearlyProLocally(input: {
  name?: string | undefined;
  mobile: string;
  email: string;
  proCode: string;
}): UnlockResult {
  const { mobile, email, proCode } = input;

  if (proCode && isMonthlyProCode(proCode)) {
    return {
      ok: false,
      error: "हा मासिक PRO (₹99) कोड आहे. मोफत ई-बुक फक्त ₹799 वार्षिक PRO प्लॅनसोबत उपलब्ध आहे.",
    };
  }

  if (proCode && /^PRO/i.test(proCode)) {
    if (mobile) {
      const expected = computeYearlyProCode(mobile);
      if (proCode.toUpperCase() !== expected) {
        return {
          ok: false,
          error:
            "हा PRO कोड तुमच्या मोबाईल नंबरशी जुळत नाही. कृपया app.gavranfarm.in मधील ₹799 वार्षिक PRO कोड तपासा.",
        };
      }
      return saveLicense({
        name: input.name?.trim() || "Yearly PRO Member",
        mobile,
        email: email || undefined,
        paymentId: expected,
        planType: "yearly_pro",
        unlockedAt: new Date().toISOString(),
      });
    }

    if (isValidYearlyProCode(proCode)) {
      return saveLicense({
        name: input.name?.trim() || "Yearly PRO Member",
        mobile: "",
        email: email || undefined,
        paymentId: proCode.toUpperCase(),
        planType: "yearly_pro",
        unlockedAt: new Date().toISOString(),
      });
    }

    return {
      ok: false,
      error:
        "अवैध PRO अनलॉक कोड! कृपया app.gavranfarm.in मधील वैध वार्षिक PRO कोड (उदा. PRO9630) टाका.",
    };
  }

  if (proCode && /^pay_[A-Za-z0-9]{6,}$/.test(proCode)) {
    return saveLicense({
      name: input.name?.trim() || "Yearly PRO Member",
      mobile,
      email: email || undefined,
      paymentId: proCode,
      planType: "yearly_pro",
      unlockedAt: new Date().toISOString(),
    });
  }

  return {
    ok: false,
    error:
      "तुमचा ₹799 वार्षिक PRO प्लॅन डेटाबेसमध्ये सापडला नाही. कृपया नोंदणीकृत मोबाईल/ईमेल सोबत PRO अनलॉक कोड (उदा. PRO...) किंवा Payment ID टाका.",
  };
}

let clientHydrated = false;

export function normalizeUnlockParam(rawParam?: string | null): "pro799" | "ebook" | null {
  if (typeof rawParam !== "string") return null;
  const normalized = rawParam.trim().replace(/\/+$/, "").toLowerCase();
  if (normalized === "pro799" || normalized === "ebook") {
    return normalized;
  }
  return null;
}

export function licenseFromUnlockParam(rawParam?: string | null): EbookLicense | null {
  const kind = normalizeUnlockParam(rawParam);
  if (kind === "pro799") {
    return {
      name: "Yearly PRO Member",
      mobile: "",
      paymentId: "PRO799",
      planType: "yearly_pro",
      unlockedAt: "",
    };
  }
  if (kind === "ebook") {
    return {
      name: "E-Book Reader",
      mobile: "",
      paymentId: "EBOOK99",
      planType: "ebook",
      unlockedAt: "",
    };
  }
  return null;
}

export type UnlockPlanKind = "pro799" | "ebook";

export function capturePendingUrlUnlock(): UnlockPlanKind | null {
  if (typeof window === "undefined") return null;
  const params = new URLSearchParams(window.location.search);
  const kind = normalizeUnlockParam(params.get("unlock"));
  if (!kind) return null;

  try {
    const cleanUrl = `${window.location.pathname}${window.location.hash || ""}`;
    window.history.replaceState({}, document.title, cleanUrl);
  } catch {
    // Ignore history replaceState restriction in constrained contexts
  }

  if (!readStoredLicense()) {
    try {
      if (isRazorpayReferrer()) {
        window.sessionStorage.removeItem(MANUAL_UNLOCK_PROMPT_KEY);
        window.sessionStorage.setItem(PENDING_ACTIVATION_KEY, "true");
        window.sessionStorage.setItem(PENDING_ACTIVATION_PLAN_KEY, kind);
      } else {
        window.sessionStorage.removeItem(PENDING_ACTIVATION_KEY);
        window.sessionStorage.removeItem(PENDING_ACTIVATION_PLAN_KEY);
        window.sessionStorage.setItem(MANUAL_UNLOCK_PROMPT_KEY, "true");
      }
    } catch {
      // Ignore sessionStorage restriction
    }
    window.dispatchEvent(new Event(LICENSE_EVENT));
  }

  return kind;
}

export function syncUrlUnlockToStorage(): UnlockPlanKind | null {
  return capturePendingUrlUnlock();
}

function readPendingActivationState(): { pending: boolean; plan: UnlockPlanKind } {
  if (typeof window === "undefined") return { pending: false, plan: "pro799" };
  try {
    const pending = window.sessionStorage.getItem(PENDING_ACTIVATION_KEY) === "true";
    const rawPlan = window.sessionStorage.getItem(PENDING_ACTIVATION_PLAN_KEY);
    const plan: UnlockPlanKind = rawPlan === "ebook" ? "ebook" : "pro799";
    return { pending, plan };
  } catch {
    return { pending: false, plan: "pro799" };
  }
}

function readManualUnlockPromptState(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(MANUAL_UNLOCK_PROMPT_KEY) === "true";
  } catch {
    return false;
  }
}

export function useEbookUnlock(_initialUnlockParam?: string): {
  unlocked: boolean;
  license: EbookLicense | null;
  pendingActivation: boolean;
  pendingPlan: UnlockPlanKind;
  manualUnlockRequired: boolean;
  dismissPendingActivation: () => void;
  dismissManualUnlockRequired: () => void;
  activateEbook: (input: { name: string; mobile: string }) => UnlockResult;
  unlockEbook: (input: { name: string; mobile: string; paymentId?: string }) => UnlockResult;
  unlockWithYearlyPro: (input: {
    name?: string;
    mobile?: string;
    email?: string;
    proCode?: string;
  }) => Promise<UnlockResult>;
} {
  const [license, setLicense] = useState<EbookLicense | null>(() => {
    if (typeof window !== "undefined" && clientHydrated) {
      return readStoredLicense();
    }
    return null;
  });
  const [pendingActivation, setPendingActivation] = useState(false);
  const [pendingPlan, setPendingPlan] = useState<UnlockPlanKind>("pro799");
  const [manualUnlockRequired, setManualUnlockRequired] = useState(false);

  useEffect(() => {
    clientHydrated = true;

    const sync = () => {
      const stored = readStoredLicense();
      setLicense(stored);
      if (stored) {
        try {
          window.sessionStorage.removeItem(PENDING_ACTIVATION_KEY);
          window.sessionStorage.removeItem(PENDING_ACTIVATION_PLAN_KEY);
          window.sessionStorage.removeItem(MANUAL_UNLOCK_PROMPT_KEY);
        } catch {
          // Ignore storage errors
        }
        setPendingActivation(false);
        setManualUnlockRequired(false);
      } else {
        const nextPending = readPendingActivationState();
        setPendingActivation(nextPending.pending);
        setPendingPlan(nextPending.plan);
        setManualUnlockRequired(readManualUnlockPromptState());
      }
    };

    // Strip ?unlock=pro799 / ?unlock=ebook from browser bar immediately; allow auto-activation only from Razorpay referrer
    const capturedPlan = capturePendingUrlUnlock();
    sync();

    window.addEventListener("storage", sync);
    window.addEventListener(LICENSE_EVENT, sync);

    if (capturedPlan) {
      return () => {
        window.removeEventListener("storage", sync);
        window.removeEventListener(LICENSE_EVENT, sync);
      };
    }

    const params = new URLSearchParams(window.location.search);
    let cancelled = false;
    const proMobile = params.get("pro_mobile")?.trim() ?? "";
    const proEmail = params.get("pro_email")?.trim() ?? "";
    const proCode = params.get("pro_code")?.trim() ?? "";

    if (!readStoredLicense() && (proMobile || proEmail || proCode)) {
      void (async () => {
        if (typeof fetch === "function") {
          try {
            const res = await fetch("/api/verify-pro-unlock", {
              method: "POST",
              headers: { "content-type": "application/json" },
              body: JSON.stringify({
                mobile: proMobile || undefined,
                email: proEmail || undefined,
                proCode: proCode || undefined,
              }),
            });
            const contentType = res.headers.get("content-type") ?? "";
            if (contentType.includes("application/json")) {
              const data = (await res.json()) as {
                ok?: boolean;
                mobile?: string;
                email?: string;
                code?: string;
                name?: string;
              };
              if (!cancelled && res.ok && data.ok) {
                const saved = saveLicense({
                  name: data.name || "Yearly PRO Member",
                  mobile:
                    data.mobile || (isValidMobile(proMobile) ? normalizeMobile(proMobile) : ""),
                  email:
                    data.email || (isValidEmail(proEmail) ? proEmail.toLowerCase() : undefined),
                  paymentId: data.code || proCode || "YEARLY-PRO",
                  planType: "yearly_pro",
                  unlockedAt: new Date().toISOString(),
                });
                if (saved.ok) setLicense(saved.license);
                return;
              }
            }
          } catch {
            // Fall through to deterministic verification
          }
        }
        if (!cancelled && proCode) {
          const fallback = verifyYearlyProLocally({
            mobile: isValidMobile(proMobile) ? normalizeMobile(proMobile) : "",
            email: isValidEmail(proEmail) ? proEmail.toLowerCase() : "",
            proCode,
          });
          if (fallback.ok) setLicense(fallback.license);
        }
      })();
    }

    return () => {
      cancelled = true;
      window.removeEventListener("storage", sync);
      window.removeEventListener(LICENSE_EVENT, sync);
    };
  }, []);

  const dismissPendingActivation = useCallback(() => {
    try {
      window.sessionStorage.removeItem(PENDING_ACTIVATION_KEY);
      window.sessionStorage.removeItem(PENDING_ACTIVATION_PLAN_KEY);
    } catch {
      // Ignore sessionStorage error
    }
    setPendingActivation(false);
    window.dispatchEvent(new Event(LICENSE_EVENT));
  }, []);

  const dismissManualUnlockRequired = useCallback(() => {
    try {
      window.sessionStorage.removeItem(MANUAL_UNLOCK_PROMPT_KEY);
    } catch {
      // Ignore sessionStorage error
    }
    setManualUnlockRequired(false);
    window.dispatchEvent(new Event(LICENSE_EVENT));
  }, []);

  const activateEbook = useCallback(
    (input: { name: string; mobile: string }): UnlockResult => {
      const cleanName = input.name.trim();
      if (cleanName.length < 2) {
        return { ok: false, error: "कृपया तुमचे पूर्ण नाव लिहा." };
      }

      const cleanMobile = normalizeMobile(input.mobile);
      if (!isValidMobile(cleanMobile)) {
        return { ok: false, error: "कृपया वैध 10 अंकी मोबाईल नंबर टाका (उदा. 9876543210)." };
      }

      const currentPending = readPendingActivationState();
      const planKind = currentPending.pending ? currentPending.plan : pendingPlan;
      const isPro = planKind === "pro799";

      const nextLicense: EbookLicense = {
        name: cleanName,
        mobile: cleanMobile,
        paymentId: isPro ? "PRO799" : "EBOOK99",
        planType: isPro ? "yearly_pro" : "ebook",
        unlockedAt: new Date().toISOString(),
      };

      const saved = saveLicense(nextLicense);
      if (!saved.ok) return saved;

      try {
        window.sessionStorage.removeItem(PENDING_ACTIVATION_KEY);
        window.sessionStorage.removeItem(PENDING_ACTIVATION_PLAN_KEY);
      } catch {
        // Ignore sessionStorage error
      }
      setPendingActivation(false);
      setLicense(saved.license);

      if (typeof fetch === "function") {
        void fetch("/api/activate-ebook", {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify({
            name: cleanName,
            mobile: cleanMobile,
            plan: planKind,
          }),
          keepalive: true,
        }).catch(() => {
          // Graceful no-op when offline or static preview
        });
      }

      return saved;
    },
    [pendingPlan],
  );

  const unlockEbook = useCallback(
    (input: { name: string; mobile: string; paymentId?: string }): UnlockResult => {
      const cleanName = input.name.trim();
      if (cleanName.length < 2) {
        return { ok: false, error: "कृपया तुमचे पूर्ण नाव लिहा (उदा. रमेश पाटील)." };
      }

      const mobile = normalizeMobile(input.mobile);
      if (!isValidMobile(mobile)) {
        return { ok: false, error: "कृपया वैध 10 अंकी मोबाईल नंबर टाका (उदा. 9876543210)." };
      }

      const rawPaymentId = input.paymentId?.trim() ?? "";
      if (!isValidRazorpayPaymentId(rawPaymentId)) {
        return {
          ok: false,
          error: "कृपया वैध Razorpay Payment ID टाका (उदा. pay_Q1xYz9AbCdEf12).",
        };
      }

      const nextLicense: EbookLicense = {
        name: cleanName,
        mobile,
        paymentId: rawPaymentId,
        planType: "ebook",
        unlockedAt: new Date().toISOString(),
      };

      const saved = saveLicense(nextLicense);
      if (saved.ok) {
        setManualUnlockRequired(false);
        setPendingActivation(false);
        setLicense(saved.license);
        if (typeof fetch === "function") {
          void fetch("/api/activate-ebook", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({
              name: cleanName,
              mobile,
              plan: "ebook",
              paymentId: rawPaymentId,
            }),
            keepalive: true,
          }).catch(() => {
            // Graceful no-op when offline
          });
        }
      }
      return saved;
    },
    [],
  );

  const unlockWithYearlyPro = useCallback(
    async (input: {
      name?: string;
      mobile?: string;
      email?: string;
      proCode?: string;
    }): Promise<UnlockResult> => {
      const mobile = input.mobile ? normalizeMobile(input.mobile) : "";
      const email = input.email ? input.email.trim().toLowerCase() : "";
      const proCode = input.proCode ? input.proCode.trim() : "";

      if (mobile && !isValidMobile(mobile)) {
        return { ok: false, error: "कृपया वैध 10 अंकी मोबाईल नंबर टाका (उदा. 9876543210)." };
      }
      if (email && !isValidEmail(email)) {
        return { ok: false, error: "कृपया वैध ईमेल पत्ता टाका (उदा. name@gmail.com)." };
      }
      if (!mobile && !email && !proCode) {
        return {
          ok: false,
          error: "कृपया तुमचा नोंदणीकृत मोबाईल नंबर, ईमेल किंवा वार्षिक PRO अनलॉक कोड टाका.",
        };
      }
      if (proCode && isMonthlyProCode(proCode)) {
        return {
          ok: false,
          error: "हा मासिक PRO (₹99) कोड आहे. मोफत ई-बुक फक्त ₹799 वार्षिक PRO प्लॅनसोबत उपलब्ध आहे.",
        };
      }

      if (typeof fetch === "function") {
        try {
          const res = await fetch("/api/verify-pro-unlock", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify({
              mobile: mobile || undefined,
              email: email || undefined,
              proCode: proCode || undefined,
            }),
          });
          const contentType = res.headers.get("content-type") ?? "";
          if (contentType.includes("application/json")) {
            const data = (await res.json()) as {
              ok?: boolean;
              error?: string;
              mobile?: string;
              email?: string;
              code?: string;
              name?: string;
            };
            if (res.ok && data.ok) {
              const saved = saveLicense({
                name: input.name?.trim() || data.name || "Yearly PRO Member",
                mobile: data.mobile || mobile,
                email: data.email || email || undefined,
                paymentId: data.code || proCode || "YEARLY-PRO",
                planType: "yearly_pro",
                unlockedAt: new Date().toISOString(),
              });
              if (saved.ok) setLicense(saved.license);
              return saved;
            }
            if (!res.ok && data.error) {
              return { ok: false, error: data.error };
            }
          }
        } catch {
          // Network or non-server environment fallback
        }
      }

      const localResult = verifyYearlyProLocally({
        name: input.name,
        mobile,
        email,
        proCode,
      });
      if (localResult.ok) {
        setLicense(localResult.license);
      }
      return localResult;
    },
    [],
  );

  return {
    unlocked: license !== null,
    license,
    pendingActivation,
    pendingPlan,
    manualUnlockRequired,
    dismissPendingActivation,
    dismissManualUnlockRequired,
    activateEbook,
    unlockEbook,
    unlockWithYearlyPro,
  };
}
