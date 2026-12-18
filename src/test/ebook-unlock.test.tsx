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
  PENDING_ACTIVATION_KEY,
  useEbookUnlock,
} from "@/hooks/use-ebook-unlock";

function UnlockFlowProbe({ initialUnlockParam }: { initialUnlockParam?: string }) {
  const {
    unlocked,
    license,
    pendingActivation,
    pendingPlan,
    dismissPendingActivation,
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
      <UnlockModal onClose={() => {}} />
    </div>
  );
}

describe("Anti-piracy e-book unlock flow", () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
    window.history.replaceState({}, "", "/ebook-print");
  });

  it("never unlocks via shared query parameters like ?unlock=gavran99", async () => {
    window.history.replaceState({}, "", "/ebook-print?unlock=gavran99");
    render(<UnlockFlowProbe />);

    await waitFor(() => {
      expect(screen.getByTestId("status")).toHaveTextContent("locked");
    });
    expect(window.localStorage.getItem(EBOOK_LICENSE_STORAGE_KEY)).toBeNull();
  });

  it("omits Payment ID input in UnlockModal and unlocks with valid Full Name + 10-digit mobile number", async () => {
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));

    try {
      const { unmount } = render(<UnlockFlowProbe />);

      expect(screen.queryByLabelText(/Payment ID/i)).not.toBeInTheDocument();

      fireEvent.change(screen.getByLabelText(/पूर्ण नाव/), { target: { value: "रमेश पाटील" } });
      fireEvent.change(screen.getByLabelText(/10 अंकी मोबाईल नंबर/), { target: { value: "12345" } });
      fireEvent.click(screen.getByRole("button", { name: /ई-बुक अनलॉक करा \(Unlock E-Book\)/ }));

      expect(screen.getByRole("alert")).toHaveTextContent("10 अंकी मोबाईल नंबर");
      expect(screen.getByTestId("status")).toHaveTextContent("locked");

      fireEvent.change(screen.getByLabelText(/10 अंकी मोबाईल नंबर/), {
        target: { value: "9876543210" },
      });
      fireEvent.click(screen.getByRole("button", { name: /ई-बुक अनलॉक करा \(Unlock E-Book\)/ }));

      await waitFor(() => {
        expect(screen.getByTestId("status")).toHaveTextContent("unlocked");
      });

      expect(screen.getByTestId("watermark")).toHaveTextContent("Licensed to: 9876543210");

      const stored = JSON.parse(window.localStorage.getItem(EBOOK_LICENSE_STORAGE_KEY) ?? "{}");
      expect(stored.mobile).toBe("9876543210");
      expect(stored.name).toBe("रमेश पाटील");

      const waLinks = screen.getAllByRole("link", { name: /WhatsApp/ });
      expect(waLinks.length).toBeGreaterThan(0);
      const href = waLinks[0]?.getAttribute("href") ?? "";
      expect(href).toContain("https://wa.me/919185266472?text=");
      expect(decodeURIComponent(href)).toContain("रमेश पाटील");
      expect(decodeURIComponent(href)).toContain("9876543210");

      // Different device/browser without localStorage remains locked
      unmount();
      window.localStorage.clear();
      render(<UnlockFlowProbe />);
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

    render(<UnlockFlowProbe />);
    await waitFor(() => {
      expect(screen.getByTestId("status")).toHaveTextContent("unlocked");
    });
    expect(screen.getByTestId("watermark")).toHaveTextContent("Licensed to: 9876543210");
  });

  it("allows ₹799 Yearly PRO users to unlock free via PRO tab and rejects Monthly GF codes", async () => {
    render(<UnlockFlowProbe />);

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

  it("strips ?unlock=pro799 immediately, opens Activate E-Book modal via pendingActivation, validates 10-digit mobile, and unlocks permanently with personalized badge", async () => {
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));

    try {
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
      render(<UnlockFlowProbe />);
      await waitFor(() => {
        expect(screen.getByTestId("status")).toHaveTextContent("unlocked");
      });
      expect(screen.getByText("स्वागत आहे, रमेश पाटील • PRO वाचक")).toBeInTheDocument();
    } finally {
      fetchSpy.mockRestore();
    }
  });

  it("strips ?unlock=ebook immediately, opens Activate E-Book modal, and persists permanently after registration", async () => {
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(new Response(JSON.stringify({ ok: true }), { status: 200 }));

    try {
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
      render(<UnlockFlowProbe />);
      await waitFor(() => {
        expect(screen.getByTestId("status")).toHaveTextContent("unlocked");
      });
    } finally {
      fetchSpy.mockRestore();
    }
  });
});
