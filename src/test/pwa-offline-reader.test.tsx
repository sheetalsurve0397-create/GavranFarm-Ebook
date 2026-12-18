import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { OfflineStatusBadge, PWAInstallButton } from "@/components/PWAInstallButton";
import { StoreSection } from "@/components/StoreSection";
import { CHAPTER_PHOTOS } from "@/content/chapter-photos";
import { EBOOK_LICENSE_STORAGE_KEY, GAVRAN_UNLOCKED_KEY } from "@/hooks/use-ebook-unlock";
import { getAllEbookOfflineAssetUrls } from "@/hooks/use-pwa-offline";

vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (opts: unknown) => opts,
  Link: ({
    children,
    to,
    ...props
  }: {
    children: React.ReactNode;
    to: string;
    [key: string]: unknown;
  }) => (
    <a href={to} {...props}>
      {children}
    </a>
  ),
}));

import { EbookPrint } from "@/routes/ebook-print";

// Stub Route.useSearch on the mocked route return value
vi.mock("@/routes/ebook-print", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/routes/ebook-print")>();
  const routeObj = actual.Route as unknown as { useSearch?: () => { unlock?: string } };
  routeObj.useSearch = () => ({});
  return actual;
});

describe("Secure In-App Offline Reader & PWA", () => {
  beforeEach(() => {
    window.localStorage.clear();
    Object.defineProperty(window.navigator, "onLine", {
      configurable: true,
      value: true,
    });
    window.matchMedia = vi.fn().mockImplementation(() => ({
      matches: false,
      media: "(display-mode: standalone)",
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
  });

  it("removes all Download PDF buttons and disables right-click & Ctrl+P/Cmd+P print shortcuts inside the reader", () => {
    window.localStorage.setItem("gavran_ebook_unlocked", "true");
    window.localStorage.setItem(
      "gavran_ebook_license",
      JSON.stringify({
        name: "किसान पाटील",
        mobile: "9876543210",
        paymentId: "PRO799",
        planType: "yearly_pro",
        unlockedAt: "2026-12-18T00:00:00.000Z",
      }),
    );

    const { container } = render(<EbookPrint />);

    expect(screen.queryByText(/Download PDF/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/PDF सेव्ह करा/i)).not.toBeInTheDocument();

    // Install button is rendered in reader header
    expect(
      screen.getByRole("button", {
        name: /📲 होम स्क्रीनवर सेव्ह करा \(ऑफलाइन वाचण्यासाठी\)/,
      }),
    ).toBeInTheDocument();

    // Right-click is blocked on the reader root
    const readerRoot = container.querySelector(".ebook")!;
    const contextEvent = new MouseEvent("contextmenu", { bubbles: true, cancelable: true });
    readerRoot.dispatchEvent(contextEvent);
    expect(contextEvent.defaultPrevented).toBe(true);

    // Print shortcut (Ctrl+P and Cmd+P) is blocked
    const ctrlP = new KeyboardEvent("keydown", {
      key: "p",
      ctrlKey: true,
      bubbles: true,
      cancelable: true,
    });
    window.dispatchEvent(ctrlP);
    expect(ctrlP.defaultPrevented).toBe(true);

    const cmdP = new KeyboardEvent("keydown", {
      key: "P",
      metaKey: true,
      bubbles: true,
      cancelable: true,
    });
    window.dispatchEvent(cmdP);
    expect(cmdP.defaultPrevented).toBe(true);
  });

  it("shows '📴 ऑफलाइन मोड सुरू' badge when offline and hides it when online or navigator.onLine is undefined", () => {
    Object.defineProperty(window.navigator, "onLine", {
      configurable: true,
      value: undefined,
    });
    const { rerender } = render(<OfflineStatusBadge />);
    expect(screen.queryByText(/📴 ऑफलाइन मोड सुरू/)).not.toBeInTheDocument();

    Object.defineProperty(window.navigator, "onLine", {
      configurable: true,
      value: true,
    });
    rerender(<OfflineStatusBadge />);
    expect(screen.queryByText(/📴 ऑफलाइन मोड सुरू/)).not.toBeInTheDocument();

    fireEvent(window, new Event("offline"));
    expect(screen.getByText(/📴 ऑफलाइन मोड सुरू/)).toBeInTheDocument();

    fireEvent(window, new Event("online"));
    expect(screen.queryByText(/📴 ऑफलाइन मोड सुरू/)).not.toBeInTheDocument();
  });

  it("includes all 15 chapter images and core offline routes in the PWA precache list", () => {
    const urls = getAllEbookOfflineAssetUrls();
    expect(urls).toContain("/");
    expect(urls).toContain("/ebook-print");
    expect(urls).toContain("/manifest.webmanifest");
    for (const photo of Object.values(CHAPTER_PHOTOS)) {
      expect(urls).toContain(photo.src);
    }
  });

  it("renders install button cleanly, triggers native prompt when available, and hides when already standalone", async () => {
    const matchMediaMock = vi.fn().mockImplementation(() => ({
      matches: false,
      media: "(display-mode: standalone)",
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    window.matchMedia = matchMediaMock;

    const { rerender } = render(<PWAInstallButton />);
    const btn = screen.getByRole("button", {
      name: /📲 होम स्क्रीनवर सेव्ह करा \(ऑफलाइन वाचण्यासाठी\)/,
    });
    expect(btn).toBeInTheDocument();

    // Clicking without deferredPrompt opens Marathi home-screen install guide modal
    fireEvent.click(btn);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /समजले, बंद करा/ }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    // When beforeinstallprompt fires, clicking triggers prompt()
    const promptSpy = vi.fn().mockResolvedValue(undefined);
    const installEvent = new Event("beforeinstallprompt") as Event & {
      prompt: () => Promise<void>;
      userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
    };
    installEvent.prompt = promptSpy;
    installEvent.userChoice = Promise.resolve({ outcome: "accepted", platform: "web" });

    fireEvent(window, installEvent);
    fireEvent.click(btn);
    expect(promptSpy).toHaveBeenCalledTimes(1);

    // Standalone mode hides the install button
    window.matchMedia = vi.fn().mockImplementation(() => ({
      matches: true,
      media: "(display-mode: standalone)",
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }));
    rerender(<PWAInstallButton key="standalone" />);
    expect(
      screen.queryByRole("button", {
        name: /📲 होम स्क्रीनवर सेव्ह करा \(ऑफलाइन वाचण्यासाठी\)/,
      }),
    ).not.toBeInTheDocument();
  });

  it("hides all purchase/unlock buttons and notice text inside EbookPrint when unlocked and renders compact mobile header pills", async () => {
    window.localStorage.setItem(GAVRAN_UNLOCKED_KEY, "true");
    window.localStorage.setItem(
      EBOOK_LICENSE_STORAGE_KEY,
      JSON.stringify({
        name: "किसान पाटील",
        mobile: "9876543210",
        paymentId: "PRO799",
        planType: "yearly_pro",
        unlockedAt: "2026-12-18T00:00:00.000Z",
      }),
    );

    render(<EbookPrint />);

    expect(screen.queryByText(/आत्ताच खरेदी करा/)).not.toBeInTheDocument();
    expect(screen.queryByText(/₹99 भरून खरेदी करा/)).not.toBeInTheDocument();
    expect(screen.queryByText(/ई-बुक अनलॉक करा/)).not.toBeInTheDocument();
    expect(screen.queryByText(/फक्त धडा 1 मोफत वाचण्यासाठी खुला आहे/)).not.toBeInTheDocument();

    expect(screen.getByRole("link", { name: /मुख्य वेबसाईट/ })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /मुखपृष्ठ/ })).toBeInTheDocument();
    expect(screen.getByText("📲 सेव्ह करा")).toBeInTheDocument();

    // Open Chapter 1 via 3D book button and confirm it shows 'धडा 1' without '(मोफत नमुना)'
    fireEvent.click(screen.getByRole("button", { name: "उघडण्यासाठी पुस्तकावर क्लिक करा" }));
    expect(screen.getByText("धडा 1")).toBeInTheDocument();
    expect(screen.queryByText(/\(मोफत नमुना\)/)).not.toBeInTheDocument();
  });

  it("replaces store e-book purchase buttons with unlocked badge and green reader button when unlocked", () => {
    const { rerender } = render(<StoreSection />);
    expect(screen.queryByText(/PDF/i)).not.toBeInTheDocument();
    expect(screen.getByRole("link", { name: /आत्ताच ₹99 मध्ये खरेदी करा/ })).toBeInTheDocument();

    rerender(<StoreSection unlocked={true} onUnlock={() => {}} />);
    expect(screen.queryByRole("link", { name: /आत्ताच ₹99 मध्ये खरेदी करा/ })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /ई-बुक अनलॉक करा/ })).not.toBeInTheDocument();
    expect(screen.getByText("✅ खरेदी केलेले (PRO अनलॉक)")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /📖 संपूर्ण ई-बुक वाचा \(सर्व 15 धडे खुले\)/ }),
    ).toBeInTheDocument();
  });

  it("renders compact side-by-side buy/unlock row on mobile when locked and slim sticky chapter selector bar", () => {
    render(<EbookPrint />);

    const mobileBuy = screen.getByText("₹99 खरेदी करा");
    const mobileUnlock = screen.getByText("अनलॉक करा");
    expect(mobileBuy.closest(".grid-cols-2")).toBeInTheDocument();
    expect(mobileUnlock.closest(".grid-cols-2")).toBeInTheDocument();

    const notice = screen.getByText(/फक्त धडा 1 मोफत वाचण्यासाठी खुला आहे/);
    expect(notice.className).toContain("hidden");
    expect(notice.className).toContain("sm:block");

    expect(screen.getByText("← मागील")).toBeInTheDocument();
    expect(screen.getByRole("combobox", { name: "धडा 1 ते 15 निवडा" })).toBeInTheDocument();
    expect(screen.getByText("पुढचे →")).toBeInTheDocument();
  });
});
