import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { UnlockedBanner } from "@/components/UnlockedBanner";
import { UnlockModal } from "@/components/UnlockModal";
import { EBOOK_LICENSE_STORAGE_KEY, useEbookUnlock } from "@/hooks/use-ebook-unlock";

function UnlockFlowProbe() {
  const { unlocked, license } = useEbookUnlock();
  return (
    <div>
      <span data-testid="status">{unlocked ? "unlocked" : "locked"}</span>
      {unlocked && license && (
        <>
          <UnlockedBanner license={license} />
          <div data-testid="watermark">Licensed to: {license.mobile}</div>
        </>
      )}
      <UnlockModal onClose={() => {}} />
    </div>
  );
}

describe("Anti-piracy e-book unlock flow", () => {
  beforeEach(() => {
    window.localStorage.clear();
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

  it("rejects invalid mobile or Payment ID and unlocks only with valid 10-digit mobile + Payment ID", async () => {
    const { unmount } = render(<UnlockFlowProbe />);

    fireEvent.change(screen.getByLabelText(/तुमचे नाव/), { target: { value: "रमेश पाटील" } });
    fireEvent.change(screen.getByLabelText(/१० अंकी मोबाईल नंबर/), { target: { value: "12345" } });
    fireEvent.change(screen.getByLabelText(/Razorpay Payment ID/), { target: { value: "abc" } });
    fireEvent.click(screen.getByRole("button", { name: /ई-बुक अनलॉक करा \(Unlock E-Book\)/ }));

    expect(screen.getByRole("alert")).toHaveTextContent("१० अंकी मोबाईल नंबर");
    expect(screen.getByTestId("status")).toHaveTextContent("locked");

    fireEvent.change(screen.getByLabelText(/१० अंकी मोबाईल नंबर/), { target: { value: "9876543210" } });
    fireEvent.click(screen.getByRole("button", { name: /ई-बुक अनलॉक करा \(Unlock E-Book\)/ }));
    expect(screen.getByRole("alert")).toHaveTextContent("Razorpay Payment ID");
    expect(screen.getByTestId("status")).toHaveTextContent("locked");

    fireEvent.change(screen.getByLabelText(/Razorpay Payment ID/), { target: { value: "pay_Test9988" } });
    fireEvent.click(screen.getByRole("button", { name: /ई-बुक अनलॉक करा \(Unlock E-Book\)/ }));

    await waitFor(() => {
      expect(screen.getByTestId("status")).toHaveTextContent("unlocked");
    });

    expect(screen.getByTestId("watermark")).toHaveTextContent("Licensed to: 9876543210");

    const stored = JSON.parse(window.localStorage.getItem(EBOOK_LICENSE_STORAGE_KEY) ?? "{}");
    expect(stored.mobile).toBe("9876543210");
    expect(stored.paymentId).toBe("pay_Test9988");
    expect(stored.name).toBe("रमेश पाटील");

    const waLinks = screen.getAllByRole("link", { name: /WhatsApp/ });
    expect(waLinks.length).toBeGreaterThan(0);
    const href = waLinks[0]?.getAttribute("href") ?? "";
    expect(href).toContain("https://wa.me/919185266472?text=");
    expect(decodeURIComponent(href)).toContain("रमेश पाटील");
    expect(decodeURIComponent(href)).toContain("9876543210");
    expect(decodeURIComponent(href)).toContain("pay_Test9988");

    // Different device/browser without localStorage remains locked
    unmount();
    window.localStorage.clear();
    render(<UnlockFlowProbe />);
    expect(screen.getByTestId("status")).toHaveTextContent("locked");
  });
});
