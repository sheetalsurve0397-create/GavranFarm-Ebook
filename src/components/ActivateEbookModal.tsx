import { Crown, KeyRound, ShieldAlert, ShieldCheck, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import type { UnlockPlanKind, UnlockResult } from "../hooks/use-ebook-unlock";

export function ActivateEbookModal({
  plan,
  onActivate,
  onClose,
}: {
  plan: UnlockPlanKind;
  onActivate: (input: { name: string; mobile: string }) => UnlockResult;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = onActivate({ name, mobile });
    if (!result.ok) {
      setError(result.error);
      return;
    }
    setError(null);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Activate E-Book"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#0B2E21]/70 p-4 backdrop-blur-sm"
    >
      <div
        className="relative w-full max-w-md rounded-2xl border-2 border-[#15803D]/30 bg-white p-6 font-marathi text-[#133322] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="बंद करा"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-[#4A5D52] transition hover:bg-[#FAF7F0] hover:text-[#133322]"
        >
          <X className="size-4" aria-hidden="true" />
        </button>

        <div className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-xs font-bold text-[#15803D]">
          <Crown className="size-3.5 text-[#D97706]" aria-hidden="true" />
          <span>
            {plan === "pro799" ? "₹799 वार्षिक PRO सदस्य नोंदणी" : "GavRan Farm ई-बुक ग्राहक नोंदणी"}
          </span>
        </div>

        <h2 className="mt-3 text-xl font-extrabold text-[#133322]">
          ई-बुक सक्रिय करा (Activate E-Book)
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[#4A5D52]">
          तुमचे सर्व 15 धडे कायमचे अनलॉक करण्यासाठी खाली तुमचे पूर्ण नाव आणि 10 अंकी मोबाईल नंबर नोंदवा.
        </p>

        <form noValidate onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          <label className="block text-sm font-bold text-[#133322]">
            पूर्ण नाव (Full Name) *
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError(null);
              }}
              placeholder="उदा. रमेश पाटील"
              required
              autoFocus
              className="mt-1 w-full rounded-xl border border-[#D5C7AE] bg-[#FAF7F0] px-3.5 py-2.5 text-sm font-normal text-[#111827] focus:border-[#15803D] focus:bg-white focus:outline-none"
            />
          </label>

          <label className="block text-sm font-bold text-[#133322]">
            10 अंकी मोबाईल नंबर (Mobile Number) *
            <input
              type="tel"
              inputMode="numeric"
              maxLength={10}
              value={mobile}
              onChange={(e) => {
                setMobile(e.target.value.replace(/\D/g, "").slice(0, 10));
                if (error) setError(null);
              }}
              placeholder="उदा. 9876543210"
              required
              className="mt-1 w-full rounded-xl border border-[#D5C7AE] bg-[#FAF7F0] px-3.5 py-2.5 text-sm font-normal tracking-wide text-[#111827] focus:border-[#15803D] focus:bg-white focus:outline-none"
            />
          </label>

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 p-3 text-xs font-semibold text-red-700"
            >
              <ShieldAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#15803D] px-4 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-[#166534] active:scale-[0.99] sm:text-base"
          >
            <KeyRound className="size-4 shrink-0" aria-hidden="true" />
            <span>ई-बुक कायमचे अनलॉक करा (Unlock E-Book Now)</span>
          </button>
        </form>

        <p className="mt-3.5 flex items-center justify-center gap-1.5 text-center text-xs text-[#4A5D52]">
          <ShieldCheck className="size-3.5 shrink-0 text-[#15803D]" aria-hidden="true" />
          <span>तुमची प्रत तुमच्या नावावर कायमस्वरूपी सुरक्षित केली जाईल.</span>
        </p>
      </div>
    </div>
  );
}
