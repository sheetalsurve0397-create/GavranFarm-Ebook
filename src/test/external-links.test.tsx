import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { RAZORPAY_LINKS } from "@/components/BuyModal";
import { StoreSection } from "@/components/StoreSection";

vi.mock("@tanstack/react-router", () => ({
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

describe("External gavranfarm.in and PRO membership links", () => {
  it("renders clickable external links for gavranfarm.in, Buy E-Book ₹99, and PRO plans opening in new tabs", () => {
    expect(RAZORPAY_LINKS.ebook).toBe("https://rzp.io/rzp/MX0J38J");
    expect(RAZORPAY_LINKS.app).toBe("https://rzp.io/rzp/BAm70719");
    expect(RAZORPAY_LINKS["app-monthly"]).toBe("https://rzp.io/rzp/zVJKFZk");

    render(<StoreSection onBuy={() => {}} />);

    const siteLink = screen.getByRole("link", { name: "gavranfarm.in" });
    expect(siteLink).toHaveAttribute("href", "https://gavranfarm.in");
    expect(siteLink).toHaveAttribute("target", "_blank");
    expect(siteLink).toHaveAttribute("rel", "noopener noreferrer");

    const buyEbook = screen.getByRole("link", { name: /आत्ताच ₹99 मध्ये खरेदी करा/ });
    expect(buyEbook).toHaveAttribute("href", "https://rzp.io/rzp/MX0J38J");
    expect(buyEbook).toHaveAttribute("target", "_blank");
    expect(buyEbook).toHaveAttribute("rel", "noopener noreferrer");

    const yearlyPro = screen.getByRole("link", { name: /वार्षिक PRO घ्या/ });
    expect(yearlyPro).toHaveAttribute("href", "https://rzp.io/rzp/BAm70719");
    expect(yearlyPro).toHaveAttribute("target", "_blank");
    expect(yearlyPro).toHaveAttribute("rel", "noopener noreferrer");

    const monthlyPro = screen.getByRole("link", { name: /मासिक PRO प्लॅन/ });
    expect(monthlyPro).toHaveAttribute("href", "https://rzp.io/rzp/zVJKFZk");
    expect(monthlyPro).toHaveAttribute("target", "_blank");
    expect(monthlyPro).toHaveAttribute("rel", "noopener noreferrer");

    const plansLink = screen.getByRole("link", { name: /gavranfarm\.in\/#plans/ });
    expect(plansLink).toHaveAttribute("href", "https://gavranfarm.in/#plans");
    expect(plansLink).toHaveAttribute("target", "_blank");
    expect(plansLink).toHaveAttribute("rel", "noopener noreferrer");
  });
});
