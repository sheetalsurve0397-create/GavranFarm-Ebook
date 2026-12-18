import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { i as CHAPTERS } from "./MotionEffects-BPOvKSxd.mjs";
import { _ as createFileRoute, g as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as CHAPTER_PHOTOS, o as file_0000000086908211a64ccbcdb0f72060_default } from "./UnlockedBanner-Dy-1UquS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ChapterMedia-DFypwfcQ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var IMG_20261121_WA0000_3__default = "/assets/IMG-20261121-WA0000(3)-Buk1WGUK.jpg";
var OFFLINE_CACHE_NAME = "gavran-ebook-offline-v3";
var OFFLINE_READY_STORAGE_KEY = "gavran_ebook_offline_cached";
function useOnlineStatus() {
	const [isOnline, setIsOnline] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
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
function usePWAInstall() {
	const [deferredPrompt, setDeferredPrompt] = (0, import_react.useState)(null);
	const [isInstalled, setIsInstalled] = (0, import_react.useState)(false);
	const [isIOS, setIsIOS] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (typeof window === "undefined") return;
		const checkStandalone = () => typeof window.matchMedia === "function" && window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
		setIsInstalled(checkStandalone());
		const userAgent = window.navigator.userAgent.toLowerCase();
		setIsIOS(/iphone|ipad|ipod/.test(userAgent));
		const handleBeforeInstallPrompt = (e) => {
			e.preventDefault();
			setDeferredPrompt(e);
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
	const install = async () => {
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
		install
	};
}
function isProductionBundlePath(rawPath) {
	if (!rawPath.startsWith("/")) return false;
	if (rawPath.startsWith("/@") || rawPath.startsWith("/src/") || rawPath.startsWith("/node_modules/") || rawPath.includes("?routes=")) return false;
	return true;
}
function getAllEbookOfflineAssetUrls() {
	const urls = /* @__PURE__ */ new Set([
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
		file_0000000086908211a64ccbcdb0f72060_default,
		IMG_20261121_WA0000_3__default
	]);
	for (const photo of Object.values(CHAPTER_PHOTOS)) if (photo?.src) urls.add(photo.src);
	if (typeof document !== "undefined") {
		document.querySelectorAll("link[rel=\"stylesheet\"][href]").forEach((el) => {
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
var offlineWarmTriggered = false;
async function registerServiceWorkerAndCacheEbook() {
	if (typeof window === "undefined") return;
	try {
		localStorage.setItem(OFFLINE_READY_STORAGE_KEY, JSON.stringify({
			chapters: CHAPTERS.length,
			cachedAt: (/* @__PURE__ */ new Date()).toISOString()
		}));
	} catch {}
	const assetUrls = getAllEbookOfflineAssetUrls();
	if (typeof caches !== "undefined") {
		caches.delete("gavran-ebook-offline-v1").catch(() => void 0);
		caches.delete("gavran-ebook-offline-v2").catch(() => void 0);
	}
	if ("serviceWorker" in navigator) try {
		const registration = await navigator.serviceWorker.register("/sw.js", { scope: "/" });
		registration.update().catch(() => void 0);
		const targetSw = registration.active || registration.waiting || registration.installing;
		if (targetSw) targetSw.postMessage({
			type: "CACHE_EBOOK_ASSETS",
			urls: assetUrls
		});
		navigator.serviceWorker.ready.then((readyReg) => {
			readyReg.active?.postMessage({
				type: "CACHE_EBOOK_ASSETS",
				urls: assetUrls
			});
		}).catch(() => void 0);
	} catch {}
	if (!offlineWarmTriggered && typeof caches !== "undefined" && window.navigator.onLine) {
		offlineWarmTriggered = true;
		try {
			const cache = await caches.open(OFFLINE_CACHE_NAME);
			await Promise.allSettled(assetUrls.map(async (rawUrl) => {
				try {
					const abs = new URL(rawUrl, window.location.origin);
					if (abs.origin !== window.location.origin) return;
					if (await cache.match(abs.href)) return;
					const res = await fetch(abs.href);
					if (res.ok) await cache.put(abs.href, res.clone());
				} catch {}
			}));
		} catch {}
	}
}
function useOfflineEbookSync() {
	(0, import_react.useEffect)(() => {
		registerServiceWorkerAndCacheEbook();
	}, []);
}
var $$splitComponentImporter = () => import("./routes-DeEei_cI.mjs");
var Route = createFileRoute("/")({
	validateSearch: (search) => typeof search["unlock"] === "string" ? { unlock: search["unlock"] } : {},
	head: () => ({ meta: [
		{ title: "गावरान कुक्कुटपालन ई-बुक ₹99 | GavRan Farm" },
		{
			name: "description",
			content: "शून्यापासून विक्रीपर्यंत — 15 धड्यांची मराठी मार्गदर्शिका, फक्त ₹99."
		},
		{
			property: "og:title",
			content: "गावरान कुक्कुटपालन ई-बुक ₹99 | GavRan Farm"
		},
		{
			property: "og:description",
			content: "15 धडे, लसीकरण तक्ता, 100 पिल्लांचा नफा हिशोब — फक्त ₹99."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
function ChapterMedia({ media, variant, lazy = false }) {
	const [videoFailed, setVideoFailed] = (0, import_react.useState)(false);
	const videoRef = (0, import_react.useRef)(null);
	const isOnline = useOnlineStatus();
	const activeVideoSrc = variant === "thumb" ? media.videoThumbSrc ?? media.videoSrc : media.videoSrc;
	const shouldShowVideo = isOnline && Boolean(activeVideoSrc) && !videoFailed;
	const width = variant === "thumb" ? 160 : 1280;
	const height = variant === "thumb" ? 90 : 720;
	(0, import_react.useEffect)(() => {
		const el = videoRef.current;
		if (!el || !shouldShowVideo) return;
		el.defaultMuted = true;
		el.muted = true;
		if (typeof el.play === "function") try {
			Promise.resolve(el.play()).catch(() => void 0);
		} catch {}
	}, [activeVideoSrc, shouldShowVideo]);
	if (shouldShowVideo && activeVideoSrc) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
		ref: videoRef,
		src: activeVideoSrc,
		poster: media.src,
		autoPlay: true,
		loop: true,
		playsInline: true,
		preload: lazy ? "metadata" : "auto",
		"aria-label": media.alt,
		onPlay: (e) => {
			e.currentTarget.muted = true;
		},
		onError: () => setVideoFailed(true),
		className: "h-full w-full object-cover print:hidden"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: media.src,
		alt: media.alt,
		width,
		height,
		loading: lazy ? "lazy" : void 0,
		referrerPolicy: "no-referrer",
		className: "chapter-photo-img hidden print:block"
	})] });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "ken-burns-motion block",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: media.src,
			alt: media.alt,
			width,
			height,
			loading: lazy ? "lazy" : void 0,
			referrerPolicy: "no-referrer",
			draggable: false,
			className: "chapter-photo-img"
		})
	});
}
//#endregion
export { useOnlineStatus as a, useOfflineEbookSync as i, IMG_20261121_WA0000_3__default as n, usePWAInstall as o, Route as r, ChapterMedia as t };
