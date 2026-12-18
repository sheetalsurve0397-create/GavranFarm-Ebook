import { useEffect, useState } from "react";
import coverAsset from "../assets/file_0000000086908211a64ccbcdb0f72060.png";
import logoAsset from "../assets/IMG-20261121-WA0000(3).jpg";
import { CHAPTER_PHOTOS } from "../content/chapter-photos";
import { CHAPTERS } from "../content/ebook";

export const OFFLINE_CACHE_NAME = "gavran-ebook-offline-v3";
export const OFFLINE_READY_STORAGE_KEY = "gavran_ebook_offline_cached";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

export function useOnlineStatus(): boolean {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    if (typeof window === "undefined") return;
    setIsOnline(typeof window.navigator.onLine === "boolean" ? window.navigator.onLine : true);

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  return isOnline;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const checkStandalone = () =>
      (typeof window.matchMedia === "function" &&
        window.matchMedia("(display-mode: standalone)").matches) ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;

    setIsInstalled(checkStandalone());

    const userAgent = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(userAgent));

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const install = async (): Promise<"accepted" | "dismissed" | "unavailable"> => {
    if (!deferredPrompt) return "unavailable";
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setIsInstalled(true);
      setDeferredPrompt(null);
      return "accepted";
    }
    return "dismissed";
  };

  return {
    isInstallable: Boolean(deferredPrompt),
    isInstalled,
    isIOS,
    install,
  };
}

function isProductionBundlePath(rawPath: string): boolean {
  if (!rawPath.startsWith("/")) return false;
  if (
    rawPath.startsWith("/@") ||
    rawPath.startsWith("/src/") ||
    rawPath.startsWith("/node_modules/") ||
    rawPath.includes("?routes=")
  ) {
    return false;
  }
  return true;
}

export function getAllEbookOfflineAssetUrls(): string[] {
  const urls = new Set<string>([
    "/",
    "/ebook-print",
    "/guide",
    "/manifest.webmanifest",
    "/favicon.png",
    "/icon.svg",
    "/apple-touch-icon.png",
    "/pwa-192x192.png",
    "/pwa-512x512.png",
    "/pwa-maskable-512x512.png",
    coverAsset,
    logoAsset,
  ]);

  for (const photo of Object.values(CHAPTER_PHOTOS)) {
    if (photo?.src) {
      urls.add(photo.src);
    }
  }

  if (typeof document !== "undefined") {
    document.querySelectorAll('link[rel="stylesheet"][href]').forEach((el) => {
      const href = el.getAttribute("href");
      if (href && isProductionBundlePath(href)) urls.add(href);
    });
    document.querySelectorAll("script[src]").forEach((el) => {
      const src = el.getAttribute("src");
      if (src && isProductionBundlePath(src)) urls.add(src);
    });
  }

  return Array.from(urls);
}

let offlineWarmTriggered = false;

export async function registerServiceWorkerAndCacheEbook(): Promise<void> {
  if (typeof window === "undefined") return;

  try {
    localStorage.setItem(
      OFFLINE_READY_STORAGE_KEY,
      JSON.stringify({
        chapters: CHAPTERS.length,
        cachedAt: new Date().toISOString(),
      }),
    );
  } catch {
    // Ignore storage quota errors in private mode
  }

  const assetUrls = getAllEbookOfflineAssetUrls();

  if (typeof caches !== "undefined") {
    void caches.delete("gavran-ebook-offline-v1").catch(() => undefined);
    void caches.delete("gavran-ebook-offline-v2").catch(() => undefined);
  }

  if ("serviceWorker" in navigator) {
    try {
      const registration = await navigator.serviceWorker.register("/sw.js", { scope: "/" });
      void registration.update().catch(() => undefined);
      const targetSw = registration.active || registration.waiting || registration.installing;
      if (targetSw) {
        targetSw.postMessage({ type: "CACHE_EBOOK_ASSETS", urls: assetUrls });
      }
      void navigator.serviceWorker.ready
        .then((readyReg) => {
          readyReg.active?.postMessage({ type: "CACHE_EBOOK_ASSETS", urls: assetUrls });
        })
        .catch(() => undefined);
    } catch {
      // Ignore SW registration errors on unsupported contexts
    }
  }

  if (!offlineWarmTriggered && typeof caches !== "undefined" && window.navigator.onLine) {
    offlineWarmTriggered = true;
    try {
      const cache = await caches.open(OFFLINE_CACHE_NAME);
      await Promise.allSettled(
        assetUrls.map(async (rawUrl) => {
          try {
            const abs = new URL(rawUrl, window.location.origin);
            if (abs.origin !== window.location.origin) return;
            const existing = await cache.match(abs.href);
            if (existing) return;
            const res = await fetch(abs.href);
            if (res.ok) {
              await cache.put(abs.href, res.clone());
            }
          } catch {
            // Ignore single asset warm failures
          }
        }),
      );
    } catch {
      // Ignore CacheStorage errors
    }
  }
}

export function useOfflineEbookSync() {
  useEffect(() => {
    void registerServiceWorkerAndCacheEbook();
  }, []);
}
