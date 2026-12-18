import { act } from "@testing-library/react";
import type { ComponentType } from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (opts: { component: React.ComponentType }) => ({
    options: opts,
    useSearch: () => ({}),
    useNavigate: () => vi.fn(),
  }),
  Link: ({
    children,
    to,
    hash,
    ...props
  }: {
    children: React.ReactNode;
    to: string;
    hash?: string;
    [key: string]: unknown;
  }) => (
    <a href={hash ? `${to}#${hash}` : to} {...props}>
      {children}
    </a>
  ),
}));

import { Route as DemoRoute } from "@/routes/demo";
import { Route as EbookPrintRoute } from "@/routes/ebook-print";
import { Route as GuideRoute } from "@/routes/guide";
import { Route as IndexRoute } from "@/routes/index";

describe("SSR to Client Hydration Parity", () => {
  it.each([
    ["Index (/)", IndexRoute.options.component],
    ["EbookPrint (/ebook-print)", EbookPrintRoute.options.component],
    ["Guide (/guide)", GuideRoute.options.component],
    ["Demo (/demo)", DemoRoute.options.component],
  ])("hydrates %s without any hydration mismatch errors", async (_name, Component) => {
    const Page = Component as ComponentType;
    window.localStorage.clear();
    window.sessionStorage.clear();

    // Pre-existing localStorage unlock should NOT cause mismatch on initial hydration pass
    window.localStorage.setItem("gavran_ebook_unlocked", "true");
    window.localStorage.setItem("gavran_customer_name", "किसान पाटील");
    window.localStorage.setItem("gavran_customer_mobile", "9876543210");

    const ssrHtml = renderToString(<Page />);

    const container = document.createElement("div");
    container.innerHTML = ssrHtml;
    document.body.appendChild(container);

    const recoverableErrors: unknown[] = [];
    const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    let root: ReturnType<typeof hydrateRoot> | undefined;
    try {
      await act(async () => {
        root = hydrateRoot(container, <Page />, {
          onRecoverableError: (err) => {
            recoverableErrors.push(err);
          },
        });
      });

      expect(recoverableErrors).toEqual([]);
      expect(consoleErrorSpy).not.toHaveBeenCalled();
    } finally {
      await act(async () => {
        root?.unmount();
      });
      consoleErrorSpy.mockRestore();
      container.remove();
    }
  });
});
