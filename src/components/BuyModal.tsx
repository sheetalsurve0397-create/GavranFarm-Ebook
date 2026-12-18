import { useState } from "react";
import { BRAND } from "../content/ebook";
import { UnlockModal } from "./UnlockModal";

export type Product = { id: "ebook" | "app" | "app-monthly"; name: string; price: number };

export const RAZORPAY_LINKS: Record<Product["id"], string> = {
  ebook: "https://rzp.io/rzp/MX0J38J",
  app: "https://rzp.io/rzp/BAm70719",
  "app-monthly": "https://rzp.io/rzp/zVJKFZk",
};

const wa = (text: string) => `https://wa.me/${BRAND.waNumber}?text=${encodeURIComponent(text)}`;

export function BuyModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const [name, setName] = useState("");
  const [showUnlock, setShowUnlock] = useState(false);
  const paymentUrl = RAZORPAY_LINKS[product.id];
  const isEbook = product.id === "ebook";

  if (showUnlock) {
    return <UnlockModal onClose={onClose} onOpenPayment={() => setShowUnlock(false)} />;
  }

  const receipt = wa(
    `नमस्कार GavRan Farm Team,\nमी "${product.name}" साठी ₹${product.price} पेमेंट पूर्ण केले आहे${name ? ` (नाव: ${name})` : ""}. पावती (Screenshot) सोबत पाठवत आहे. कृपया पुढील ॲक्सेस द्या.`,
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Razorpay पेमेंट"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-foreground/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-card p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          सुरक्षित ऑनलाइन पेमेंट (Razorpay)
        </p>
        <h2 className="mt-1 text-xl font-bold text-primary">
          {isEbook ? "₹99 भरून संपूर्ण ई-बुक अनलॉक करा" : product.name}
        </h2>
        {isEbook && <p className="mt-0.5 text-sm text-muted-foreground">{product.name}</p>}
        <p className="mt-1 text-3xl font-extrabold">{isEbook ? "₹99" : `₹${product.price}`}</p>

        <div className="mt-4 rounded-xl border border-dashed border-primary/40 bg-secondary p-4 text-sm">
          <p className="font-semibold text-primary">
            💳 UPI, कार्ड, नेटबँकिंग किंवा वॉलेटने सुरक्षित पेमेंट करा.
          </p>
          <p className="mt-1 text-muted-foreground">
            मदतीसाठी WhatsApp: <span className="font-bold text-foreground">{BRAND.whatsapp}</span>
          </p>
        </div>

        <a
          href={paymentUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-4 block rounded-xl bg-success px-4 py-3.5 text-center text-lg font-bold text-primary-foreground shadow-lg hover:opacity-90"
        >
          {isEbook ? "🔒 ₹99 भरून पेमेंट करा →" : `🔒 Razorpay वर ₹${product.price} भरा →`}
        </a>

        {isEbook && (
          <button
            type="button"
            onClick={() => setShowUnlock(true)}
            className="mt-3 block w-full rounded-xl border-2 border-primary bg-primary/10 px-4 py-2.5 text-center text-sm font-bold text-primary transition hover:bg-primary/20"
          >
            🔓 पेमेंट झाले आहे? ई-बुक अनलॉक करा (Unlock E-Book) →
          </button>
        )}

        <label className="mt-4 block text-sm">
          पेमेंटनंतर पावती पाठवण्यासाठी तुमचे नाव (ऐच्छिक):
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="तुमचे पूर्ण नाव लिहा"
            className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2"
          />
        </label>

        <a
          href={receipt}
          target="_blank"
          rel="noreferrer"
          className="mt-3 block rounded-lg border border-success bg-success/10 px-4 py-2.5 text-center text-sm font-bold text-success hover:bg-success/20"
        >
          पेमेंट पूर्ण झाले • WhatsApp वर पावती पाठवा
        </a>

        <button
          type="button"
          onClick={onClose}
          className="mt-4 w-full text-sm text-muted-foreground underline"
        >
          बंद करा
        </button>
      </div>
    </div>
  );
}
