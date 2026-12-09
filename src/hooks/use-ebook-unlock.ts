import { useCallback, useEffect, useState } from "react";
import { BRAND } from "../content/ebook";

export const EBOOK_LICENSE_STORAGE_KEY = "gavranfarm_ebook_license";
const LEGACY_UNLOCK_STORAGE_KEY = "gavranfarm_ebook_unlocked";
const LICENSE_EVENT = "gavranfarm:license-updated";

export type EbookLicense = {
  name: string;
  mobile: string;
  paymentId: string;
  unlockedAt: string;
};

export function normalizeMobile(raw: string): string {
  return raw.replace(/[\s-]/g, "").trim();
}

export function isValidMobile(raw: string): boolean {
  return /^\d{10}$/.test(normalizeMobile(raw));
}

export function isValidPaymentId(raw: string): boolean {
  const id = raw.trim();
  if (!/^[A-Za-z0-9_-]+$/.test(id)) return false;
  if (id.toLowerCase().startsWith("pay_") && id.length >= 6) return true;
  return id.length >= 8;
}

export function validateLicenseRecord(data: unknown): EbookLicense | null {
  if (!data || typeof data !== "object") return null;
  const record = data as Partial<EbookLicense>;
  if (typeof record.mobile !== "string" || !isValidMobile(record.mobile)) return null;
  if (typeof record.paymentId !== "string" || !isValidPaymentId(record.paymentId)) return null;

  return {
    name: typeof record.name === "string" ? record.name.trim() : "",
    mobile: normalizeMobile(record.mobile),
    paymentId: record.paymentId.trim(),
    unlockedAt: typeof record.unlockedAt === "string" ? record.unlockedAt : "",
  };
}

export function readStoredLicense(): EbookLicense | null {
  try {
    window.localStorage.removeItem(LEGACY_UNLOCK_STORAGE_KEY);
    const raw = window.localStorage.getItem(EBOOK_LICENSE_STORAGE_KEY);
    if (!raw) return null;
    return validateLicenseRecord(JSON.parse(raw));
  } catch {
    return null;
  }
}

export function buildUnlockWhatsAppUrl(license: EbookLicense): string {
  const message = [
    "नमस्कार GavRan Farm Team,",
    "मी ₹99 चे गावरान कुक्कुटपालन ई-बुक अनलॉक केले आहे.",
    `नाव: ${license.name || "नमूद केलेले नाही"}`,
    `मोबाईल नंबर: ${license.mobile}`,
    `Payment ID: ${license.paymentId}`,
  ].join("\n");

  return `https://wa.me/${BRAND.waNumber}?text=${encodeURIComponent(message)}`;
}

export type UnlockResult =
  | { ok: true; license: EbookLicense }
  | { ok: false; error: string };

export function useEbookUnlock(): {
  unlocked: boolean;
  license: EbookLicense | null;
  unlockEbook: (input: { name: string; mobile: string; paymentId: string }) => UnlockResult;
} {
  const [license, setLicense] = useState<EbookLicense | null>(null);

  useEffect(() => {
    const sync = () => {
      setLicense(readStoredLicense());
    };
    sync();

    window.addEventListener("storage", sync);
    window.addEventListener(LICENSE_EVENT, sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(LICENSE_EVENT, sync);
    };
  }, []);

  const unlockEbook = useCallback((input: { name: string; mobile: string; paymentId: string }): UnlockResult => {
    const mobile = normalizeMobile(input.mobile);
    if (!isValidMobile(mobile)) {
      return { ok: false, error: "कृपया वैध १० अंकी मोबाईल नंबर टाका (उदा. 9876543210)." };
    }

    const paymentId = input.paymentId.trim();
    if (!isValidPaymentId(paymentId)) {
      return {
        ok: false,
        error: "कृपया वैध Razorpay Payment ID टाका (जो 'pay_' ने सुरू होतो किंवा किमान ८ अक्षरांचा असतो).",
      };
    }

    const nextLicense: EbookLicense = {
      name: input.name.trim(),
      mobile,
      paymentId,
      unlockedAt: new Date().toISOString(),
    };

    try {
      window.localStorage.setItem(EBOOK_LICENSE_STORAGE_KEY, JSON.stringify(nextLicense));
      window.localStorage.removeItem(LEGACY_UNLOCK_STORAGE_KEY);
    } catch {
      return { ok: false, error: "ब्राउझर स्टोरेज उपलब्ध नाही. कृपया नॉर्मल मोडमध्ये प्रयत्न करा." };
    }

    setLicense(nextLicense);
    window.dispatchEvent(new Event(LICENSE_EVENT));
    return { ok: true, license: nextLicense };
  }, []);

  return {
    unlocked: license !== null,
    license,
    unlockEbook,
  };
}
