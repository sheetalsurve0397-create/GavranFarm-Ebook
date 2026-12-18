import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ActivateEbookModal } from "@/components/ActivateEbookModal";
import { UnlockedBanner } from "@/components/UnlockedBanner";
import { UnlockModal } from "@/components/UnlockModal";
import {
  APP_PRO_STORAGE_KEY,
  CUSTOMER_MOBILE_STORAGE_KEY,
  CUSTOMER_NAME_STORAGE_KEY,
  EBOOK_LICENSE_STORAGE_KEY,
  GAVRAN_UNLOCKED_KEY,
  MANUAL_UNLOCK_PROMPT_KEY,
  PENDING_ACTIVATION_KEY,
  useEbookUnlock,
} from "@/hooks/use-ebook-unlock";

function setDocumentReferrer(value: string) {
  Object.defineProperty(document, "referrer", {
    configurable: true,
    value,
  });
}

function UnlockFlowProbe({
  initialUnlockParam,
  alwaysShowManualModal = false,
}: {
  initialUnlockParam?: string;
  alwaysShowManualModal?: boolean;
}) {
  const {
    unlocked,
    license,
    pendingActivation,
    pendingPlan,
    manualUnlockRequired,
    dismissPendingActivation,
    dismissManualUnlockRequired,
    activateEbook,
  } = useEbookUnlock(initialUnlockParam);
  return (
    <div>
      <span data-testid="status">{unlocked ? "unlocked" : "locked"}</span>
      {unlocked && license && (
        <>
          <UnlockedBanner license={license} />
          <div data-testid="watermark">Licensed to: {license.mobile}</div>
        </>
      )}
      {pendingActivation && !unlocked && (
        <ActivateEbookModal
          plan={pendingPlan}
          onActivate={activateEbook}
          onClose={dismissPendingActivation}
        />
      )}
      {(alwaysShowManualModal || (manualUnlockRequired && !unlocked)) && (
        <UnlockModal
          blockedDirectUnlock={manualUnlockRequired}
          onClose={dismissManualUnlockRequired}
        />
      )}
    </div>
  );
}

describe("Anti-piracy e-book unlock flow", () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
    window.history.replaceState({}, "", "/ebook-print");
    setDocumentReferrer("");
  });

  it("never unlocks via shared query parameters like ?unlock=gavran99", async () => {
    window.history.replaceState({}, "", "/ebook-print?unlock=gavran99");
    render(<UnlockFlowProbe alwaysShowManualModal />);

    await waitFor(() => {
      expect(screen.getByTestId("status")).toHaveTextContent("locked");
    });
    expect(window.localStorage.getItem(EBOOK_LICENSE_STORAGE_KEY)).toBeNull();
  });

  it("requires Full Name, 10-digit mobile number, AND valid Razorpay Payment ID (pay_...) in UnlockModal", async () => {
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));

    try {
      const { unmount } = render(<UnlockFlowProbe alwaysShowManualModal />);

      expect(screen.getByLabelText(/Razorpay Payment ID/i)).toBeInTheDocument();

      fireEvent.change(screen.getByLabelText(/पूर्ण नाव/), { target: { value: "रमेश पाटील" } });
      fireEvent.change(screen.getByLabelText(/10 अंकी मोबाईल नंबर/), { target: { value: "12345" } });
      fireEvent.click(screen.getByRole("button", { name: /ई-बुक अनलॉक करा \(Unlock E-Book\)/ }));

      expect(screen.getByRole("alert")).toHaveTextContent("10 अंकी मोबाईल नंबर");
      expect(screen.getByTestId("status")).toHaveTextContent("locked");

      // Valid mobile but missing/invalid Payment ID must be rejected
      fireEvent.change(screen.getByLabelText(/10 अंकी मोबाईल नंबर/), {
        target: { value: "9876543210" },
      });
      fireEvent.change(screen.getByLabelText(/Razorpay Payment ID/i), {
        target: { value: "invalid123" },
      });
      fireEvent.click(screen.getByRole("button", { name: /ई-बुक अनलॉक करा \(Unlock E-Book\)/ }));

      expect(screen.getByRole("alert")).toHaveTextContent("Razorpay Payment ID");
      expect(screen.getByTestId("status")).toHaveTextContent("locked");

      // Valid pay_... Razorpay Payment ID unlocks permanently
      fireEvent.change(screen.getByLabelText(/Razorpay Payment ID/i), {
        target: { value: "pay_AbCdEf123456" },
      });
      fireEvent.click(screen.getByRole("button", { name: /ई-बुक अनलॉक करा \(Unlock E-Book\)/ }));

      await waitFor(() => {
        expect(screen.getByTestId("status")).toHaveTextContent("unlocked");
      });

      expect(screen.getByTestId("watermark")).toHaveTextContent("Licensed to: 9876543210");

      const stored = JSON.parse(window.localStorage.getItem(EBOOK_LICENSE_STORAGE_KEY) ?? "{}");
      expect(stored.mobile).toBe("9876543210");
      expect(stored.name).toBe("रमेश पाटील");
      expect(stored.paymentId).toBe("pay_AbCdEf123456");

      const waLinks = screen.getAllByRole("link", { name: /WhatsApp/ });
      expect(waLinks.length).toBeGreaterThan(0);
      const href = waLinks[0]?.getAttribute("href") ?? "";
      expect(href).toContain("https://wa.me/919185266472?text=");
      expect(decodeURIComponent(href)).toContain("रमेश पाटील");
      expect(decodeURIComponent(href)).toContain("9876543210");
      expect(decodeURIComponent(href)).toContain("pay_AbCdEf123456");

      // Different device/browser without localStorage remains locked
      unmount();
      window.localStorage.clear();
      render(<UnlockFlowProbe alwaysShowManualModal />);
      expect(screen.getByTestId("status")).toHaveTextContent("locked");
    } finally {
      fetchSpy.mockRestore();
    }
  });

  it("automatically unlocks all chapters when an active ₹799 Yearly PRO plan exists from app.gavranfarm.in", async () => {
    window.localStorage.setItem(
      APP_PRO_STORAGE_KEY,
      JSON.stringify({
        plan: "yearly",
        code: "PRO9630",
        mobile: "9876543210",
        ebookUnlocked: true,
        activatedAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 30 * 86400000).toISOString(),
      }),
    );

    render(<UnlockFlowProbe alwaysShowManualModal />);
    await waitFor(() => {
      expect(screen.getByTestId("status")).toHaveTextContent("unlocked");
    });
    expect(screen.getByTestId("watermark")).toHaveTextContent("Licensed to: 9876543210");
  });

  it("allows ₹799 Yearly PRO users to unlock free via PRO tab and rejects Monthly GF codes", async () => {
    render(<UnlockFlowProbe alwaysShowManualModal />);

    fireEvent.click(screen.getByRole("tab", { name: /₹799 वार्षिक PRO/ }));

    fireEvent.change(screen.getByLabelText(/नोंदणीकृत मोबाईल नंबर/), {
      target: { value: "9876543210" },
    });
    fireEvent.change(screen.getByLabelText(/वार्षिक PRO अनलॉक कोड/), {
      target: { value: "GF6420" },
    });
    fireEvent.click(screen.getByRole("button", { name: /PRO प्लॅनद्वारे मोफत अनलॉक करा/ }));

    await waitFor(() => {
      expect(screen.getByRole("alert")).toHaveTextContent("मासिक PRO");
    });
    expect(screen.getByTestId("status")).toHaveTextContent("locked");

    fireEvent.change(screen.getByLabelText(/वार्षिक PRO अनलॉक कोड/), {
      target: { value: "PRO9630" },
    });
    fireEvent.click(screen.getByRole("button", { name: /PRO प्लॅनद्वारे मोफत अनलॉक करा/ }));

    await waitFor(() => {
      expect(screen.getByTestId("status")).toHaveTextContent("unlocked");
    });
    const stored = JSON.parse(window.localStorage.getItem(EBOOK_LICENSE_STORAGE_KEY) ?? "{}");
    expect(stored.planType).toBe("yearly_pro");
    expect(stored.paymentId).toBe("PRO9630");
  });

  it("blocks direct ?unlock=pro799 or ?unlock=ebook URL sharing without Razorpay referrer, strips query param, and opens UnlockModal requiring pay_... ID", async () => {
    setDocumentReferrer("");
    window.history.replaceState({}, "", "/?unlock=pro799");
    render(<UnlockFlowProbe initialUnlockParam="pro799" />);

    await waitFor(() => {
      expect(window.location.search).toBe("");
      expect(window.sessionStorage.getItem(PENDING_ACTIVATION_KEY)).toBeNull();
      expect(window.sessionStorage.getItem(MANUAL_UNLOCK_PROMPT_KEY)).toBe("true");
      expect(
        screen.getByRole("dialog", { name: "ई-बुक अनलॉक करा (Unlock E-Book)" }),
      ).toBeInTheDocument();
    });

    expect(screen.queryByRole("dialog", { name: "Activate E-Book" })).not.toBeInTheDocument();
    expect(screen.getByTestId("status")).toHaveTextContent("locked");
    expect(screen.getByLabelText(/Razorpay Payment ID/i)).toBeInTheDocument();
  });

  it("strips ?unlock=pro799 when referred by razorpay.com, opens Activate E-Book modal, validates 10-digit mobile, and unlocks permanently", async () => {
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));

    try {
      setDocumentReferrer("https://pages.razorpay.com/pl_abc123");
      window.history.replaceState({}, "", "/?unlock=pro799");
      const { unmount } = render(<UnlockFlowProbe initialUnlockParam="pro799" />);

      // URL parameter stripped immediately and pendingActivation stored in sessionStorage
      await waitFor(() => {
        expect(window.location.search).toBe("");
        expect(window.sessionStorage.getItem(PENDING_ACTIVATION_KEY)).toBe("true");
        expect(screen.getByRole("dialog", { name: "Activate E-Book" })).toBeInTheDocument();
      });
      expect(screen.getByTestId("status")).toHaveTextContent("locked");

      const dialog = within(screen.getByRole("dialog", { name: "Activate E-Book" }));

      // Validates Name and 10-digit Mobile Number
      fireEvent.change(dialog.getByLabelText(/पूर्ण नाव/), { target: { value: "रमेश पाटील" } });
      fireEvent.change(dialog.getByLabelText(/10 अंकी मोबाईल नंबर/), { target: { value: "12345" } });
      fireEvent.click(
        dialog.getByRole("button", { name: /ई-बुक कायमचे अनलॉक करा \(Unlock E-Book Now\)/ }),
      );
      expect(dialog.getByRole("alert")).toHaveTextContent("10 अंकी मोबाईल नंबर");
      expect(screen.getByTestId("status")).toHaveTextContent("locked");

      // Enter valid 10-digit mobile and submit
      fireEvent.change(dialog.getByLabelText(/10 अंकी मोबाईल नंबर/), {
        target: { value: "9876543210" },
      });
      fireEvent.click(
        dialog.getByRole("button", { name: /ई-बुक कायमचे अनलॉक करा \(Unlock E-Book Now\)/ }),
      );

      await waitFor(() => {
        expect(screen.getByTestId("status")).toHaveTextContent("unlocked");
      });

      expect(screen.queryByRole("dialog", { name: "Activate E-Book" })).not.toBeInTheDocument();
      expect(window.sessionStorage.getItem(PENDING_ACTIVATION_KEY)).toBeNull();
      expect(screen.getByText("स्वागत आहे, रमेश पाटील • PRO वाचक")).toBeInTheDocument();
      expect(
        screen.getByText("🎉 अभिनंदन! तुमचे संपूर्ण 15 धड्यांचे ई-बुक कायमचे अनलॉक झाले आहे."),
      ).toBeInTheDocument();

      expect(window.localStorage.getItem(GAVRAN_UNLOCKED_KEY)).toBe("true");
      expect(window.localStorage.getItem(CUSTOMER_NAME_STORAGE_KEY)).toBe("रमेश पाटील");
      expect(window.localStorage.getItem(CUSTOMER_MOBILE_STORAGE_KEY)).toBe("9876543210");
      const stored = JSON.parse(window.localStorage.getItem(EBOOK_LICENSE_STORAGE_KEY) ?? "{}");
      expect(stored.planType).toBe("yearly_pro");
      expect(stored.paymentId).toBe("PRO799");
      expect(stored.name).toBe("रमेश पाटील");
      expect(stored.mobile).toBe("9876543210");

      expect(fetchSpy).toHaveBeenCalledWith(
        "/api/activate-ebook",
        expect.objectContaining({ method: "POST" }),
      );

      // Remains permanently unlocked on future visits without ?unlock=pro799
      unmount();
      setDocumentReferrer("");
      render(<UnlockFlowProbe />);
      await waitFor(() => {
        expect(screen.getByTestId("status")).toHaveTextContent("unlocked");
      });
      expect(screen.getByText("स्वागत आहे, रमेश पाटील • PRO वाचक")).toBeInTheDocument();
    } finally {
      fetchSpy.mockRestore();
    }
  });

  it("strips ?unlock=ebook when referred by rzp.io, opens Activate E-Book modal, and persists permanently after registration", async () => {
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));

    try {
      setDocumentReferrer("https://rzp.io/rzp/MX0J38J");
      window.history.replaceState({}, "", "/?unlock=ebook");
      const { unmount } = render(<UnlockFlowProbe />);

      await waitFor(() => {
        expect(window.location.search).toBe("");
        expect(window.sessionStorage.getItem(PENDING_ACTIVATION_KEY)).toBe("true");
        expect(screen.getByRole("dialog", { name: "Activate E-Book" })).toBeInTheDocument();
      });

      const dialog = within(screen.getByRole("dialog", { name: "Activate E-Book" }));
      fireEvent.change(dialog.getByLabelText(/पूर्ण नाव/), { target: { value: "सुनीता देशमुख" } });
      fireEvent.change(dialog.getByLabelText(/10 अंकी मोबाईल नंबर/), {
        target: { value: "9123456789" },
      });
      fireEvent.click(
        dialog.getByRole("button", { name: /ई-बुक कायमचे अनलॉक करा \(Unlock E-Book Now\)/ }),
      );

      await waitFor(() => {
        expect(screen.getByTestId("status")).toHaveTextContent("unlocked");
      });

      expect(screen.getByText("स्वागत आहे, सुनीता देशमुख • PRO वाचक")).toBeInTheDocument();
      expect(window.localStorage.getItem(GAVRAN_UNLOCKED_KEY)).toBe("true");
      const stored = JSON.parse(window.localStorage.getItem(EBOOK_LICENSE_STORAGE_KEY) ?? "{}");
      expect(stored.planType).toBe("ebook");
      expect(stored.paymentId).toBe("EBOOK99");
      expect(stored.name).toBe("सुनीता देशमुख");
      expect(stored.mobile).toBe("9123456789");

      // Remains permanently unlocked on future visits without ?unlock=ebook
      unmount();
      setDocumentReferrer("");
      render(<UnlockFlowProbe />);
      await waitFor(() => {
        expect(screen.getByTestId("status")).toHaveTextContent("unlocked");
      });
    } finally {
      fetchSpy.mockRestore();
    }
  });
});
