import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react, t as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { c as Crown, d as ChevronLeft, f as ChevronDown, n as WifiOff, o as Lock, s as KeyRound, t as X, u as ChevronRight } from "../_libs/lucide-react.mjs";
import { a as CONCLUSION, c as FAQ_TITLE, d as RAZORPAY_LINKS, f as ROI, g as VACCINES, h as UnlockModal, i as CHAPTERS, l as INTRO_SIGN, n as BREEDS, o as CONCLUSION_TITLE, p as ROI500, r as BuyModal, s as FAQS, t as BRAND, v as syncUrlUnlockToStorage, y as useEbookUnlock } from "./MotionEffects-BPOvKSxd.mjs";
import { _ as createFileRoute, b as useRouter, d as Scripts, f as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, v as createRootRouteWithContext, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as UnlockedBanner, n as CHAPTER_PHOTOS, o as file_0000000086908211a64ccbcdb0f72060_default, r as EBOOK, t as ActivateEbookModal } from "./UnlockedBanner-Dy-1UquS.mjs";
import { t as Route$3 } from "./guide-CpchP0KJ.mjs";
import { a as useOnlineStatus, i as useOfflineEbookSync, n as IMG_20261121_WA0000_3__default, o as usePWAInstall, r as Route$4, t as ChapterMedia } from "./ChapterMedia-DFypwfcQ.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-858iUM7-.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-BJFe0BKn.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message: describeThrown(error),
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$2 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{
				name: "theme-color",
				content: "#133322"
			},
			{
				name: "mobile-web-app-capable",
				content: "yes"
			},
			{
				name: "apple-mobile-web-app-capable",
				content: "yes"
			},
			{
				name: "apple-mobile-web-app-status-bar-style",
				content: "default"
			},
			{
				name: "apple-mobile-web-app-title",
				content: "GavRan Book"
			},
			{ title: "GavRan Farm — गावरान कुक्कुटपालन ई-बुक" },
			{
				name: "description",
				content: "शितल सुर्वे लिखित 15 धड्यांची गावरान कुक्कुटपालन मार्गदर्शिका."
			},
			{
				name: "author",
				content: "Lovable"
			},
			{
				property: "og:title",
				content: "GavRan Farm — गावरान कुक्कुटपालन ई-बुक"
			},
			{
				property: "og:description",
				content: "शितल सुर्वे लिखित 15 धड्यांची गावरान कुक्कुटपालन मार्गदर्शिका."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:site",
				content: "@Lovable"
			}
		],
		links: [
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;600;700;800&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/apple-touch-icon.png"
			},
			{
				rel: "icon",
				href: "/icon.svg",
				type: "image/svg+xml"
			},
			{
				rel: "icon",
				href: "/favicon.png",
				type: "image/png"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "mr",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$2.useRouteContext();
	(0, import_react.useEffect)(() => {
		syncUrlUnlockToStorage();
	}, []);
	useOfflineEbookSync();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
	});
}
var $$splitComponentImporter = () => import("./demo-CDeOUN1o.mjs");
var Route$1 = createFileRoute("/demo")({
	head: () => ({ meta: [
		{ title: "Smart App PRO मोफत डेमो | GavRan Farm" },
		{
			name: "description",
			content: "GavRan Farm Smart App PRO चा 6 पायऱ्यांचा मोफत डेमो."
		},
		{
			property: "og:title",
			content: "Smart App PRO डेमो | GavRan Farm"
		},
		{
			property: "og:description",
			content: "6 सोप्या पायऱ्यांत फार्म व्यवस्थापन."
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
var EXTRAS = [
	{
		tip: "पहिल्या वर्षी 100–200 पिल्लांपासून सुरुवात करा आणि प्रत्येक खर्चाची नोंद ठेवा; अनुभव वाढल्यावरच संख्या वाढवा.",
		checklist: [
			"गावरान अंडी व मांसाला वर्षभर मागणी",
			"कमी भांडवलात सुरुवात शक्य",
			"लहान सुरुवात, नंतर विस्तार"
		]
	},
	{
		tip: "पिल्ले नेहमी खात्रीशीर हॅचरी किंवा ओळखीच्या फार्ममधूनच घ्या; स्वस्त पिल्लांच्या मोहात पडू नका.",
		checklist: [
			"हवामान व उद्दिष्टानुसार जात निवडा",
			"अस्सल गावरान पक्ष्याची ओळख करा",
			"संकरित पिल्लांपासून सावध राहा"
		]
	},
	{
		tip: "शेडची लांबी पूर्व-पश्चिम ठेवा, म्हणजे दुपारचे थेट ऊन आत येत नाही आणि शेड थंड राहते.",
		checklist: [
			"उंच, पाणी न साचणारी जागा",
			"हवा खेळती राहील अशी जाळी",
			"स्थानिक साहित्याने कमी खर्च"
		]
	},
	{
		tip: "पिल्ले येण्याच्या 24 तास आधी ब्रूडर चालू करून तापमान तपासा; पिल्ले दिव्याभोवती गोळा झाली तर ऊब कमी आहे.",
		checklist: [
			"शेड धुऊन निर्जंतुक करा",
			"भुसा/तूस अंथरूण तयार ठेवा",
			"पहिल्या दिवशी गूळ-पाणी द्या"
		]
	},
	{
		tip: "अझोला व हिरवा चारा रोजच्या खाद्यात मिसळल्यास खाद्य खर्च लक्षणीय कमी होतो.",
		checklist: [
			"वयानुसार संतुलित खाद्य",
			"स्वच्छ, ताजे पाणी सतत उपलब्ध",
			"भांडी रोज धुवा"
		]
	},
	{
		tip: "रात्री पक्षी नेहमी बंद शेडमध्ये ठेवा; कुत्रे, मांजर व रानटी प्राण्यांपासून संरक्षण सर्वात महत्त्वाचे.",
		checklist: [
			"दिवसा मुक्त संचार, रात्री शेड",
			"कुंपणाने सुरक्षित परिसर",
			"नैसर्गिक खाद्याचा लाभ"
		]
	},
	{
		tip: "लसीकरणाची तारीख कॅलेंडरवर किंवा अॅपमध्ये लिहून ठेवा; एकही डोस चुकवू नका.",
		checklist: [
			"वेळापत्रकाप्रमाणे लस द्या",
			"लस थंड साखळीत ठेवा",
			"लसीकरणाआधी पाणी थोडा वेळ बंद ठेवा"
		]
	},
	{
		tip: "आजारी पक्षी दिसताच लगेच वेगळा करा आणि पशुवैद्यकाचा सल्ला घ्या.",
		checklist: [
			"शेडमध्ये बाहेरच्यांचा प्रवेश मर्यादित",
			"पायपुसणी/चुना वापरा",
			"मेलेले पक्षी खोल पुरा"
		]
	},
	{
		tip: "उन्हाळ्यात पाण्यात इलेक्ट्रोलाइट द्या आणि छतावर गवत किंवा पोती टाका.",
		checklist: [
			"उन्हाळा: थंडावा व पाणी",
			"पावसाळा: कोरडे अंथरूण",
			"हिवाळा: ऊब व पडदे"
		]
	},
	{
		tip: "अंडी दिवसातून दोनदा गोळा करा आणि घरट्यांत स्वच्छ, कोरडा भुसा ठेवा.",
		checklist: [
			"पुरेसा प्रकाश व कॅल्शियम",
			"शांत, अंधारी घरटी",
			"ताण टाळा"
		]
	},
	{
		tip: "हर्बल उपाय प्रतिबंधासाठी उत्तम आहेत; गंभीर आजारात मात्र पशुवैद्यकाचा सल्ला घ्या.",
		checklist: [
			"हळद, लसूण, तुळस यांचा वापर",
			"प्रमाण योग्य ठेवा",
			"गंभीर आजारात तज्ञ सल्ला"
		]
	},
	{
		tip: "WhatsApp ग्रुप व नियमित ग्राहक यादी तयार करा; थेट विक्रीत सर्वाधिक नफा मिळतो.",
		checklist: [
			"स्वतःचा ब्रँड व पॅकिंग",
			"थेट ग्राहक जोडणी",
			"दर्जा व वेळेवर पुरवठा"
		]
	},
	{
		tip: "प्रत्येक बॅचचा खर्च व उत्पन्न वेगळे लिहा, म्हणजे कुठे गळती होते ते लगेच कळते.",
		checklist: [
			"पिल्ले, खाद्य, औषध खर्च मोजा",
			"मरतूक कमी ठेवा",
			"विक्री दर आधी ठरवा"
		]
	},
	{
		tip: "उबवणीसाठी 7 दिवसांपेक्षा जुनी नसलेली, स्वच्छ व मध्यम आकाराची अंडी निवडा.",
		checklist: [
			"चांगली कुडक कोंबडी निवडा",
			"अंडी रोज तपासा",
			"पिल्लांना लगेच ऊब द्या"
		]
	},
	{
		tip: "योजनांची ताजी माहिती जिल्हा पशुसंवर्धन कार्यालयातून घ्या आणि सर्व कागदपत्रे तयार ठेवा.",
		checklist: [
			"अनुदान व बँक कर्ज माहिती",
			"आवश्यक परवाने",
			"रोजचा हिशोब वही किंवा अॅपमध्ये"
		]
	}
];
function EbookFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "ebook-footer",
		children: [
			"GavRan Farm — गावरान कुक्कुटपालन मार्गदर्शन | अधिकृत वेबसाइट:",
			" ",
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "https://gavranfarm.in",
				target: "_blank",
				rel: "noopener noreferrer",
				className: "cursor-pointer font-semibold text-[#0E3A2A] underline-offset-2 transition hover:underline",
				children: BRAND.site
			})
		]
	});
}
function EbookTable({ kind }) {
	if (kind === "breeds") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "ebook-table-wrap",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
			className: "ebook-table",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "#" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "जात" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "वैशिष्ट्ये" })
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: BREEDS.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: i + 1 }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					className: "font-semibold",
					children: r[0]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: r[1] })
			] }, r[0])) })]
		})
	});
	if (kind === "vaccine") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "ebook-table-wrap",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
			className: "ebook-table",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "पिल्लाचे वय (दिवस)" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "लसीचे नाव (Vaccine)" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "देण्याची पद्धत" })
			] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: VACCINES.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: r.map((c, j) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: c }, j)) }, r[0])) })]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "ebook-table-wrap",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
			className: "ebook-table",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("th", { children: [
				"तपशील (",
				kind === "roi500" ? "500" : "100",
				" पिल्लांची बॅच)"
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
				className: "text-right",
				children: "अंदाजे खर्च / उत्पन्न (₹)"
			})] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: (kind === "roi500" ? ROI500 : ROI).map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
				className: r[2] ? "font-bold" : "",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: r[0] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					className: "text-right whitespace-nowrap",
					children: r[1]
				})]
			}, r[0])) })]
		})
	});
}
function EbookCustomTable({ table }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "ebook-table-wrap",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
			className: "ebook-table",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: table.headers.map((header) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: header }, header)) }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: table.rows.map((row, rowIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
				className: table.boldLastRow && rowIndex === table.rows.length - 1 ? "font-bold" : "",
				children: row.map((cell, cellIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: cell }, `${cellIndex}-${cell}`))
			}, `${rowIndex}-${row[0]}`)) })]
		})
	});
}
function EbookShedDiagram() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		className: "shed-diagram",
		viewBox: "0 0 1000 700",
		role: "img",
		"aria-labelledby": "shed-title shed-desc",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("title", {
				id: "shed-title",
				children: "100 ते 200 कोंबड्यांसाठी आदर्श शेड व मुक्त संचार क्षेत्राचा नकाशा"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("desc", {
				id: "shed-desc",
				children: "पूर्व-पश्चिम दिशेतील रात्रीचा शेड, ड्रिंकर्स, फिडर्स, घरटी, दोन फिरती चरण क्षेत्रे, सावलीची झाडे आणि धूळ स्नान कोपरा."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("marker", {
				id: "arrow",
				markerWidth: "10",
				markerHeight: "10",
				refX: "5",
				refY: "5",
				orient: "auto-start-reverse",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M 0 0 L 10 5 L 0 10 z",
					fill: "var(--primary)"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pattern", {
				id: "fence",
				width: "18",
				height: "18",
				patternUnits: "userSpaceOnUse",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M0 0L18 18M18 0L0 18",
					stroke: "var(--muted-foreground)",
					strokeWidth: "1",
					opacity: "0.45"
				})
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "0",
				y: "0",
				width: "1000",
				height: "700",
				rx: "18",
				fill: "var(--card)"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "500",
				y: "42",
				textAnchor: "middle",
				fontSize: "25",
				fontWeight: "700",
				fill: "var(--primary)",
				children: "100 ते 200 कोंबड्यांसाठी आदर्श नकाशा"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("g", {
				stroke: "var(--primary)",
				strokeWidth: "3",
				markerStart: "url(#arrow)",
				markerEnd: "url(#arrow)",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
					x1: "185",
					y1: "90",
					x2: "815",
					y2: "90"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "145",
				y: "98",
				textAnchor: "end",
				fontSize: "22",
				fontWeight: "700",
				fill: "var(--primary)",
				children: "पश्चिम"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "855",
				y: "98",
				fontSize: "22",
				fontWeight: "700",
				fill: "var(--primary)",
				children: "पूर्व"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "500",
				y: "122",
				textAnchor: "middle",
				fontSize: "17",
				fill: "var(--muted-foreground)",
				children: "शेडची लांबी पूर्व–पश्चिम दिशेने"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "100",
				y: "155",
				width: "800",
				height: "180",
				rx: "8",
				fill: "var(--secondary)",
				stroke: "var(--primary)",
				strokeWidth: "4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
				d: "M80 165L500 125L920 165",
				fill: "none",
				stroke: "var(--gold)",
				strokeWidth: "14",
				strokeLinecap: "round"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "500",
				y: "178",
				textAnchor: "middle",
				fontSize: "22",
				fontWeight: "700",
				fill: "var(--primary)",
				children: "छप्पर असलेला रात्रीचा शेड — 200 ते 400 चौ. फूट"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "500",
				y: "202",
				textAnchor: "middle",
				fontSize: "15",
				fill: "var(--muted-foreground)",
				children: "3 ते 4 इंच कोरडे तूस • वरच्या बाजूने हवा खेळती"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
					x: "125",
					y: "225",
					width: "190",
					height: "82",
					rx: "8",
					fill: "var(--card)",
					stroke: "var(--gold)",
					strokeWidth: "2"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "220",
					y: "250",
					textAnchor: "middle",
					fontSize: "18",
					fontWeight: "700",
					fill: "var(--foreground)",
					children: "घरटी / खुराडे"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "220",
					y: "277",
					textAnchor: "middle",
					fontSize: "15",
					fill: "var(--muted-foreground)",
					children: "अंधारी एका बाजूला"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "220",
					y: "298",
					textAnchor: "middle",
					fontSize: "14",
					fill: "var(--muted-foreground)",
					children: "मऊ गवत व कडा"
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "450",
					cy: "258",
					r: "35",
					fill: "var(--card)",
					stroke: "var(--primary)",
					strokeWidth: "3"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M425 258H475",
					stroke: "var(--primary)",
					strokeWidth: "4"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "450",
					y: "316",
					textAnchor: "middle",
					fontSize: "18",
					fontWeight: "700",
					fill: "var(--foreground)",
					children: "पाणी / ड्रिंकर्स"
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M605 226L645 226L636 275H614Z",
					fill: "var(--card)",
					stroke: "var(--accent)",
					strokeWidth: "3"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ellipse", {
					cx: "625",
					cy: "280",
					rx: "42",
					ry: "12",
					fill: "var(--card)",
					stroke: "var(--accent)",
					strokeWidth: "3"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
					x: "625",
					y: "316",
					textAnchor: "middle",
					fontSize: "18",
					fontWeight: "700",
					fill: "var(--foreground)",
					children: "खाद्य / फिडर्स"
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "785",
				y: "325",
				width: "90",
				height: "25",
				fill: "var(--card)",
				stroke: "var(--primary)",
				strokeWidth: "3"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "830",
				y: "375",
				textAnchor: "middle",
				fontSize: "16",
				fill: "var(--primary)",
				children: "पक्षींसाठी दार"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "100",
				y: "350",
				width: "800",
				height: "260",
				fill: "url(#fence)",
				stroke: "var(--primary)",
				strokeWidth: "4"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
				x1: "500",
				y1: "350",
				x2: "500",
				y2: "610",
				stroke: "var(--primary)",
				strokeWidth: "3",
				strokeDasharray: "10 8"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "125",
				y: "375",
				width: "350",
				height: "46",
				rx: "8",
				fill: "var(--card)",
				opacity: "0.94"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "300",
				y: "405",
				textAnchor: "middle",
				fontSize: "20",
				fontWeight: "700",
				fill: "var(--primary)",
				children: "चरण क्षेत्र A — पहिले 15 दिवस"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "525",
				y: "375",
				width: "350",
				height: "46",
				rx: "8",
				fill: "var(--card)",
				opacity: "0.94"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "700",
				y: "405",
				textAnchor: "middle",
				fontSize: "20",
				fontWeight: "700",
				fill: "var(--primary)",
				children: "चरण क्षेत्र B — पुढील 15 दिवस"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "300",
				y: "448",
				textAnchor: "middle",
				fontSize: "15",
				fill: "var(--foreground)",
				children: "मेथी घास / बरसीम • 6 फूट जाळी"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "700",
				y: "448",
				textAnchor: "middle",
				fontSize: "15",
				fill: "var(--foreground)",
				children: "विश्रांती व नवीन पेरणी • वरची जाळी"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", {
				stroke: "var(--primary)",
				strokeWidth: "5",
				fill: "var(--secondary)",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M190 555V490",
						fill: "none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "190",
						cy: "482",
						r: "45"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M405 555V495",
						fill: "none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "405",
						cy: "486",
						r: "42"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M610 555V490",
						fill: "none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "610",
						cy: "482",
						r: "45"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M820 555V495",
						fill: "none"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "820",
						cy: "486",
						r: "42"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "190",
				y: "582",
				textAnchor: "middle",
				fontSize: "16",
				fontWeight: "700",
				fill: "var(--primary)",
				children: "शेवगा"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "405",
				y: "582",
				textAnchor: "middle",
				fontSize: "16",
				fontWeight: "700",
				fill: "var(--primary)",
				children: "तुती"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "610",
				y: "582",
				textAnchor: "middle",
				fontSize: "16",
				fontWeight: "700",
				fill: "var(--primary)",
				children: "हादगा"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "820",
				y: "582",
				textAnchor: "middle",
				fontSize: "16",
				fontWeight: "700",
				fill: "var(--primary)",
				children: "कडुलिंब"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
				x: "675",
				y: "520",
				width: "105",
				height: "64",
				rx: "12",
				fill: "var(--secondary)",
				stroke: "var(--gold)",
				strokeWidth: "3"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "727",
				y: "545",
				textAnchor: "middle",
				fontSize: "15",
				fontWeight: "700",
				fill: "var(--foreground)",
				children: "धूळ स्नान"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "727",
				y: "566",
				textAnchor: "middle",
				fontSize: "12",
				fill: "var(--foreground)",
				children: "वाळू + राख"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "500",
				y: "650",
				textAnchor: "middle",
				fontSize: "18",
				fontWeight: "700",
				fill: "var(--primary)",
				children: "दोन्ही क्षेत्रे दर 15 दिवसांनी बदला • सुरक्षित कुंपण • मोकळी हवा व सावली"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
				x: "500",
				y: "678",
				textAnchor: "middle",
				fontSize: "14",
				fill: "var(--muted-foreground)",
				children: "नकाशा प्रमाणात नाही; पक्षीसंख्या व जागेनुसार मापे बदलावीत."
			})
		]
	});
}
function renderEbookBlock(b, i) {
	if ("p" in b) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: b.p }, i);
	if ("h" in b) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: b.h }, i);
	if ("note" in b) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "italic text-[#1F2937]",
		children: [
			"(",
			b.note,
			")"
		]
	}, i);
	if ("ul" in b) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: b.ul.map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: x }, x)) }, i);
	if ("customTable" in b) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EbookCustomTable, { table: b.customTable }, i);
	if ("diagram" in b) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EbookShedDiagram, {}, i);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EbookTable, { kind: b.table }, i);
}
function resolveInitialPageFromHash(unlocked) {
	if (typeof window === "undefined") return 0;
	const match = /^#dhada-(\d+)$/.exec(window.location.hash.trim());
	if (!match) return 0;
	const num = Number.parseInt(match[1] ?? "", 10);
	if (!Number.isFinite(num) || num < 1 || num > CHAPTERS.length) return 0;
	if (!unlocked && num > 1) return num;
	return num;
}
function EbookFlipReader({ coverSrc, logoSrc, supportEmail, unlocked, license, onOpenUnlock }) {
	const totalPages = unlocked ? CHAPTERS.length + 3 : CHAPTERS.length + 1;
	const [page, setPage] = (0, import_react.useState)(0);
	const [flipAnim, setFlipAnim] = (0, import_react.useState)(null);
	const timerRef = (0, import_react.useRef)(null);
	const animCounterRef = (0, import_react.useRef)(0);
	const stageRef = (0, import_react.useRef)(null);
	const touchStartRef = (0, import_react.useRef)(null);
	const pointerStartRef = (0, import_react.useRef)(null);
	const lastSwipeAtRef = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		const syncHashPage = () => {
			const target = resolveInitialPageFromHash(unlocked);
			if (target > 0) setPage(target);
		};
		syncHashPage();
		window.addEventListener("hashchange", syncHashPage);
		return () => {
			window.removeEventListener("hashchange", syncHashPage);
			if (timerRef.current !== null) window.clearTimeout(timerRef.current);
		};
	}, [unlocked]);
	const scrollReaderToTop = () => {
		if (typeof window === "undefined") return;
		const el = stageRef.current;
		if (el && typeof el.scrollIntoView === "function") {
			const rect = el.getBoundingClientRect();
			if (rect.top < 0 || rect.top > 180) el.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
		}
	};
	const turnToPage = (targetPage, explicitDir) => {
		const bounded = Math.max(0, Math.min(totalPages - 1, targetPage));
		if (bounded === page) return;
		const dir = explicitDir ?? (bounded > page ? "next" : "prev");
		if (timerRef.current !== null) window.clearTimeout(timerRef.current);
		animCounterRef.current += 1;
		setFlipAnim({
			dir,
			fromPage: page,
			key: animCounterRef.current
		});
		setPage(bounded);
		scrollReaderToTop();
		timerRef.current = window.setTimeout(() => {
			setFlipAnim(null);
			timerRef.current = null;
		}, 520);
	};
	const goNext = () => {
		if (page >= totalPages - 1) return;
		turnToPage(page + 1, "next");
	};
	const goPrev = () => {
		if (page <= 0) return;
		turnToPage(page - 1, "prev");
	};
	const handleCoverActivate = () => {
		if (Date.now() - lastSwipeAtRef.current < 320) return;
		turnToPage(1, "next");
	};
	const handleTouchStart = (e) => {
		const touch = e.touches[0];
		if (!touch) return;
		touchStartRef.current = {
			x: touch.clientX,
			y: touch.clientY
		};
	};
	const handleTouchEnd = (e) => {
		const start = touchStartRef.current;
		touchStartRef.current = null;
		const touch = e.changedTouches[0];
		if (!start || !touch) return;
		const dx = touch.clientX - start.x;
		const dy = touch.clientY - start.y;
		if (Math.abs(dx) >= 42 && Math.abs(dx) > Math.abs(dy) * 1.15) {
			lastSwipeAtRef.current = Date.now();
			if (dx < 0) goNext();
			else goPrev();
		}
	};
	const handlePointerDown = (e) => {
		if (e.pointerType === "touch") return;
		pointerStartRef.current = {
			x: e.clientX,
			y: e.clientY
		};
	};
	const handlePointerUp = (e) => {
		if (e.pointerType === "touch") return;
		const start = pointerStartRef.current;
		pointerStartRef.current = null;
		if (!start) return;
		const dx = e.clientX - start.x;
		const dy = e.clientY - start.y;
		if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
			lastSwipeAtRef.current = Date.now();
			if (dx < 0) goNext();
			else goPrev();
		}
	};
	const getPageLabel = (p) => {
		if (p === 0) return "मुखपृष्ठ (Cover)";
		if (p >= 1 && p <= CHAPTERS.length) return `धडा ${p} / ${CHAPTERS.length}`;
		if (p === CHAPTERS.length + 1) return "प्रश्नोत्तरे (FAQ)";
		return "समारोप";
	};
	const renderWatermarkOverlay = (pageIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		"aria-hidden": "true",
		"data-testid": `page-${pageIdx}-watermark-logo`,
		className: "ebook-watermark-overlay pointer-events-none absolute inset-0 z-20 flex select-none items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: logoSrc,
			alt: "",
			"aria-hidden": "true",
			draggable: false,
			className: "w-[260px] max-w-[74%] select-none opacity-[0.14] mix-blend-multiply sm:w-[310px]"
		})
	});
	const renderPageContent = (pageIdx, isLeaf = false) => {
		if (pageIdx === 0) {
			const bookCoverImg = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: coverSrc,
				alt: "Gavran Farm ई-बुक कव्हर",
				width: 1024,
				height: 1536,
				draggable: false,
				className: "aspect-[2/3] h-auto w-full object-cover"
			});
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "ebook-cover relative flex flex-col items-center rounded-2xl border border-[#FDE047]/35 bg-gradient-to-br from-[#14532D] to-[#166534] px-4 py-5 text-center text-[#FFFFFF] shadow-lg sm:px-10 sm:py-9",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "https://gavranfarm.in",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "cursor-pointer text-xs font-bold tracking-widest text-[#FDE047] underline-offset-4 transition hover:underline sm:text-sm",
						children: BRAND.site
					}),
					isLeaf ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "reader-3d-book-btn mt-4 w-48 overflow-hidden rounded-xl border-2 border-[#FDE047]/55 sm:w-60",
						children: bookCoverImg
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: handleCoverActivate,
						"aria-label": "उघडण्यासाठी पुस्तकावर क्लिक करा",
						className: "reader-3d-book-btn mt-4 w-48 cursor-pointer overflow-hidden rounded-xl border-2 border-[#FDE047]/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047] sm:w-60",
						children: bookCoverImg
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 mb-0 text-xs font-bold !text-[#FDE047] sm:text-sm",
						children: "📖 उघडण्यासाठी पुस्तकावर क्लिक करा"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-3 text-2xl font-extrabold leading-snug !text-[#FFFFFF] sm:text-3xl",
						children: BRAND.title
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-base font-bold !text-[#FDE047] sm:text-xl",
						children: BRAND.subtitle
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 inline-flex items-center rounded-full border border-[#FDE047]/45 bg-[#FDE047]/15 px-4 py-1 text-sm font-bold !text-[#FDE047]",
						children: unlocked ? "✅ खरेदी केलेले (PRO अनलॉक)" : "ई-बुक किंमत: फक्त ₹99"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 text-sm font-semibold !text-[#FFFFFF] sm:text-base",
						children: [
							"प्रकाशक: GavRan Farm (",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "https://gavranfarm.in",
								target: "_blank",
								rel: "noopener noreferrer",
								className: "cursor-pointer font-bold text-[#FDE047] underline-offset-4 transition hover:underline",
								children: BRAND.site
							}),
							")"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-xs !text-[#FFFFFF]/90 sm:text-sm",
						children: [
							BRAND.address,
							" | ईमेल: ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[#FDE047]",
								children: supportEmail
							})
						]
					})
				]
			});
		}
		if (pageIdx >= 1 && pageIdx <= CHAPTERS.length) {
			const chapterIdx = pageIdx - 1;
			const c = CHAPTERS[chapterIdx];
			if (!c) return null;
			const photo = CHAPTER_PHOTOS[chapterIdx];
			if (!(chapterIdx === 0 || unlocked)) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative rounded-2xl border border-[#E5D9C3] bg-[#FAF8F2] p-4 text-[#111827] shadow-md sm:p-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative z-10",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "chapter-no",
									children: ["धडा ", pageIdx]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-3 py-1 text-xs font-bold text-accent",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
										className: "size-3.5",
										"aria-hidden": "true"
									}), "लॉक केलेला धडा"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-2 text-2xl font-extrabold text-[#0B2E21]",
								children: c.title
							}),
							photo && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "chapter-photo-frame relative my-4 aspect-video w-full shadow-md",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChapterMedia, {
									media: photo,
									variant: "chapter",
									lazy: true
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute right-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-foreground/80 px-3 py-1 text-xs font-bold text-background backdrop-blur-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
										className: "size-3.5",
										"aria-hidden": "true"
									}), "प्रीमियम धडा"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 rounded-2xl border border-primary/20 bg-secondary/75 p-6 text-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mx-auto mb-3 flex size-14 items-center justify-center rounded-full bg-accent/15 text-accent",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
											className: "size-7",
											"aria-hidden": "true"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
										className: "!mt-0 text-lg font-extrabold text-primary",
										children: [
											"धडा ",
											pageIdx,
											" वाचण्यासाठी लॉक आहे"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm text-muted-foreground",
										children: "संपूर्ण मार्गदर्शन, शास्त्रशुद्ध तक्ते व शेतकरी टिप्स वाचण्यासाठी पेमेंट आवश्यक आहे (किंवा ₹799 वार्षिक PRO प्लॅनमध्ये मोफत)."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-5 flex flex-wrap justify-center gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: RAZORPAY_LINKS.ebook,
											target: "_blank",
											rel: "noopener noreferrer",
											className: "inline-flex items-center justify-center gap-2 rounded-xl bg-success px-6 py-3 text-base font-bold text-primary-foreground shadow-lg transition hover:opacity-90",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
												className: "size-4",
												"aria-hidden": "true"
											}), "₹99 भरून ई-बुक खरेदी करा →"]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: onOpenUnlock,
											className: "inline-flex items-center justify-center gap-2 rounded-xl border-2 border-primary bg-primary/10 px-5 py-3 text-sm font-bold text-primary transition hover:bg-primary/20",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, {
												className: "size-4",
												"aria-hidden": "true"
											}), "ई-बुक अनलॉक करा"]
										})]
									})
								]
							})
						]
					}),
					renderWatermarkOverlay(pageIdx),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EbookFooter, {})
				]
			});
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				id: isLeaf ? void 0 : `dhada-${pageIdx}`,
				className: "ebook-page relative !my-0 !w-full !min-h-0 rounded-2xl border border-[#E5D9C3] bg-[#FAF8F2] !px-4 !pt-4 !pb-12 text-[#111827] shadow-md sm:!px-12 sm:!pt-8 sm:!pb-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative z-10",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "chapter-no",
								children: chapterIdx === 0 && !unlocked ? `धडा ${pageIdx} (मोफत नमुना)` : `धडा ${pageIdx}`
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: c.title }),
							photo && !isLeaf && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "chapter-photo-frame my-3 mb-5 aspect-video w-full shadow-md",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChapterMedia, {
									media: photo,
									variant: "chapter",
									lazy: chapterIdx > 0
								})
							}),
							c.blocks.map(renderEbookBlock),
							EXTRAS[chapterIdx] && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "ebook-tip",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "💡 खास शेतकरी टीप:" }),
									" ",
									EXTRAS[chapterIdx].tip
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "ebook-check",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "✅ मुख्य सारांश" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: EXTRAS[chapterIdx].checklist.map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: x }, x)) })]
							})] })
						]
					}),
					renderWatermarkOverlay(pageIdx),
					unlocked && license && chapterIdx >= 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "license-watermark",
						"data-testid": `chapter-${pageIdx}-watermark`,
						children: ["Licensed to: ", license.mobile || license.email || license.paymentId]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EbookFooter, {})
				]
			});
		}
		if (pageIdx === CHAPTERS.length + 1) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "ebook-page relative !my-0 !w-full !min-h-0 rounded-2xl border border-[#E5D9C3] bg-[#FAF8F2] !px-5 !pt-6 !pb-16 text-[#111827] shadow-md sm:!px-12 sm:!pt-10 sm:!pb-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: FAQ_TITLE }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 space-y-4",
						children: FAQS.map(([q, a]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "ebook-faq-item",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: q }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: a })]
						}, q))
					})]
				}),
				renderWatermarkOverlay(pageIdx),
				license && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "license-watermark",
					children: ["Licensed to: ", license.mobile || license.email || license.paymentId]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EbookFooter, {})
			]
		});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
			className: "ebook-page relative !my-0 !w-full !min-h-0 rounded-2xl border border-[#E5D9C3] bg-[#FAF8F2] !px-5 !pt-6 !pb-16 text-[#111827] shadow-md sm:!px-12 sm:!pt-10 sm:!pb-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: CONCLUSION_TITLE }),
						CONCLUSION.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: t }, t)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 text-right font-semibold",
							children: INTRO_SIGN
						})
					]
				}),
				renderWatermarkOverlay(pageIdx),
				license && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "license-watermark",
					children: ["Licensed to: ", license.mobile || license.email || license.paymentId]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EbookFooter, {})
			]
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: stageRef,
		className: "no-print mx-auto max-w-[218mm] scroll-mt-14 px-2.5 py-2.5 sm:px-6 sm:py-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sticky top-0 z-20 mb-2.5 flex items-center gap-1.5 rounded-xl border border-[#E5D9C3] bg-white/95 px-2 py-1.5 shadow-sm backdrop-blur-xs sm:mb-4 sm:gap-2 sm:px-3 sm:py-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: goPrev,
						disabled: page === 0,
						"aria-label": "मागील पान ←",
						className: "inline-flex shrink-0 cursor-pointer items-center gap-0.5 whitespace-nowrap rounded-lg border border-[#D5C7AE] bg-[#FAF7F0] px-2 py-1.5 text-xs font-bold text-[#133322] transition hover:border-[#D97706] hover:bg-[#F3E9D7] disabled:cursor-not-allowed disabled:opacity-40 sm:px-3.5 sm:text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {
							className: "hidden size-4 shrink-0 sm:inline",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "← मागील" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "sr-only",
								htmlFor: "reader-chapter-jump",
								children: "धडा 1 ते 15 निवडा"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								id: "reader-chapter-jump",
								"aria-label": "धडा 1 ते 15 निवडा",
								value: page,
								onChange: (e) => turnToPage(Number(e.target.value)),
								className: "w-full min-w-0 cursor-pointer appearance-none truncate rounded-lg border border-[#D5C7AE] bg-[#FAF7F0] py-1.5 pl-2.5 pr-7 text-xs font-bold text-[#133322] focus:border-[#15803D] focus:outline-none sm:pl-3 sm:pr-8 sm:text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: 0,
										children: "📘 धडा 1 ते 15 निवडा"
									}),
									CHAPTERS.map((ch, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: idx + 1,
										children: [
											idx === 0 || unlocked ? "📖" : "🔒",
											" धडा ",
											idx + 1,
											": ",
											ch.title
										]
									}, ch.title)),
									unlocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: CHAPTERS.length + 1,
										children: ["❓ ", "शेतकऱ्यांचे नेहमी विचारले जाणारे 20 व्यावहारिक प्रश्न व अचूक उत्तरे (FAQ)"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: CHAPTERS.length + 2,
										children: ["✨ ", "समारोप: यशाचा मूलमंत्र"]
									})] })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
								className: "pointer-events-none absolute right-2 top-1/2 size-3.5 -translate-y-1/2 text-[#133322]/75 sm:size-4",
								"aria-hidden": "true"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: goNext,
						disabled: page === totalPages - 1,
						"aria-label": "पुढचे पान →",
						className: "inline-flex shrink-0 cursor-pointer items-center gap-0.5 whitespace-nowrap rounded-lg bg-[#15803D] px-2.5 py-1.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#14532D] disabled:cursor-not-allowed disabled:opacity-40 sm:px-3.5 sm:text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "पुढचे →" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {
							className: "hidden size-4 shrink-0 sm:inline",
							"aria-hidden": "true"
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "reader-flip-stage relative mx-auto w-full select-none",
				onContextMenu: (e) => e.preventDefault(),
				onDragStart: (e) => e.preventDefault(),
				onTouchStart: handleTouchStart,
				onTouchEnd: handleTouchEnd,
				onTouchCancel: () => {
					touchStartRef.current = null;
				},
				onPointerDown: handlePointerDown,
				onPointerUp: handlePointerUp,
				onPointerCancel: () => {
					pointerStartRef.current = null;
				},
				onKeyDown: (e) => {
					if (e.key === "ArrowRight") {
						e.preventDefault();
						goNext();
					} else if (e.key === "ArrowLeft") {
						e.preventDefault();
						goPrev();
					}
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative z-10",
						children: renderPageContent(page)
					}),
					flipAnim && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						"aria-hidden": "true",
						className: "reader-under-shadow pointer-events-none absolute inset-0 z-15 rounded-2xl"
					}, `under-${flipAnim.key}`),
					flipAnim && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						"aria-hidden": "true",
						className: `pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-2xl ${flipAnim.dir === "next" ? "reader-leaf-next" : "reader-leaf-prev"}`,
						children: [renderPageContent(flipAnim.fromPage, true), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "reader-fold-shadow pointer-events-none absolute inset-0 rounded-2xl" })]
					}, flipAnim.key)
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex items-center justify-between gap-2 rounded-2xl border border-[#E5D9C3] bg-white/95 px-3.5 py-3 shadow-sm",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: goPrev,
						disabled: page === 0,
						className: "inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#D5C7AE] bg-[#FAF7F0] px-3.5 py-2.5 text-xs font-bold text-[#133322] transition hover:border-[#D97706] hover:bg-[#F3E9D7] disabled:cursor-not-allowed disabled:opacity-40 sm:px-5 sm:text-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "मागील पान ←" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "block text-xs font-extrabold text-[#133322] sm:text-sm",
							"aria-live": "polite",
							children: getPageLabel(page)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden text-[11px] text-[#4A5D52] sm:block",
							children: "स्वाइप करा किंवा बटण दाबून पान उलटा"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: goNext,
						disabled: page === totalPages - 1,
						className: "inline-flex cursor-pointer items-center gap-1 rounded-xl bg-[#F59E0B] px-3.5 py-2.5 text-xs font-extrabold text-[#133322] shadow transition hover:bg-[#D97706] disabled:cursor-not-allowed disabled:opacity-40 sm:px-5 sm:text-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "पुढचे पान →" })
					})
				]
			})
		]
	});
}
function OfflineStatusBadge() {
	if (useOnlineStatus()) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		role: "status",
		"aria-live": "polite",
		className: "inline-flex items-center gap-1.5 rounded-full border border-[#F59E0B]/60 bg-[#78350F]/80 px-3 py-1 text-xs font-bold text-[#FDE047] shadow-xs",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, {
			className: "size-3.5 shrink-0",
			"aria-hidden": "true"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "📴 ऑफलाइन मोड सुरू" })]
	});
}
function PWAInstallButton() {
	const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
	const [showGuide, setShowGuide] = (0, import_react.useState)(false);
	if (isInstalled) return null;
	const handleInstallClick = async () => {
		if (isInstallable) {
			if (await install() !== "unavailable") return;
		}
		setShowGuide(true);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: handleInstallClick,
		className: "inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-full border border-[#FDE047]/70 bg-[#F59E0B] px-2 py-1 text-xs font-extrabold text-[#133322] shadow transition hover:bg-[#FCD34D] sm:rounded-lg sm:px-3.5 sm:py-1.5 sm:text-sm",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sm:hidden",
			children: "📲 सेव्ह करा"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "hidden sm:inline",
			children: "📲 होम स्क्रीनवर सेव्ह करा (ऑफलाइन वाचण्यासाठी)"
		})]
	}), showGuide && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "pwa-install-guide-title",
		className: "fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs",
		onClick: () => setShowGuide(false),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full max-w-md rounded-2xl border-2 border-[#E5D9C3] bg-[#FAF8F2] p-6 text-[#133322] shadow-2xl",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setShowGuide(false),
					"aria-label": "बंद करा",
					className: "absolute right-3 top-3 rounded-lg p-1.5 text-[#4A5D52] transition hover:bg-[#E5D9C3]/50 hover:text-[#133322]",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
						className: "size-5",
						"aria-hidden": "true"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					id: "pwa-install-guide-title",
					className: "pr-8 text-lg font-extrabold text-[#133322]",
					children: "📲 होम स्क्रीनवर ई-बुक ॲप सेव्ह करा"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm leading-relaxed text-[#3D5245]",
					children: "सर्व 15 धडे व चित्रे तुमच्या फोनमध्ये ऑफलाइन वाचनासाठी सेव्ह झाली आहेत. इंटरनेटशिवाय थेट उघडण्यासाठी:"
				}),
				isIOS ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
					className: "mt-3 list-decimal space-y-2 pl-5 text-sm font-medium text-[#133322]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						"Safari ब्राउझरच्या खालच्या किंवा वरच्या बारमधील ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Share (शेअर ⬆️)" }),
						" बटणावर टॅप करा."
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						"खाली स्क्रोल करून ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Add to Home Screen (होम स्क्रीनवर जोडा)" }),
						" निवडा आणि",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Add" }),
						" दाबा."
					] })]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
					className: "mt-3 list-decimal space-y-2 pl-5 text-sm font-medium text-[#133322]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						"Chrome किंवा ब्राउझरच्या वरच्या उजव्या कोपऱ्यातील ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "⋮ मेनू" }),
						" बटणावर टॅप करा."
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Install App" }),
						" किंवा",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Add to Home screen (होम स्क्रीनवर जोडा)" }),
						" वर टॅप करा."
					] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setShowGuide(false),
					className: "mt-5 w-full cursor-pointer rounded-xl bg-[#15803D] py-2.5 text-sm font-bold text-white transition hover:bg-[#14532D]",
					children: "समजले, बंद करा ✓"
				})
			]
		})
	})] });
}
var Route = createFileRoute("/ebook-print")({
	validateSearch: (search) => typeof search["unlock"] === "string" ? { unlock: search["unlock"] } : {},
	head: () => ({ meta: [
		{ title: "गावरान कुक्कुटपालन ई-बुक ₹99 | GavRan Farm" },
		{
			name: "description",
			content: "15 धड्यांची संपूर्ण गावरान कुक्कुटपालन मार्गदर्शिका — फक्त ₹99 (इन-ॲप ऑफलाइन रीडर)."
		},
		{
			property: "og:title",
			content: "गावरान कुक्कुटपालन ई-बुक ₹99 | GavRan Farm"
		},
		{
			property: "og:description",
			content: "शून्यापासून विक्रीपर्यंत — 15 धडे, फक्त ₹99, GavRan Farm."
		},
		{
			property: "og:type",
			content: "book"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		},
		{
			name: "robots",
			content: "noindex"
		}
	] }),
	component: EbookPrint
});
var SUPPORT_EMAIL = "support@gavranfarm.in";
function EbookPrint() {
	const { unlock } = Route.useSearch();
	const [buyProduct, setBuyProduct] = (0, import_react.useState)(null);
	const [unlockOpen, setUnlockOpen] = (0, import_react.useState)(false);
	const { unlocked, license, pendingActivation, pendingPlan, manualUnlockRequired, dismissPendingActivation, dismissManualUnlockRequired, activateEbook } = useEbookUnlock(unlock);
	const openUnlockPopup = () => setUnlockOpen(true);
	const showUnlockModal = unlockOpen || manualUnlockRequired && !unlocked;
	const closeUnlockModal = () => {
		setUnlockOpen(false);
		dismissManualUnlockRequired();
	};
	useOfflineEbookSync();
	(0, import_react.useEffect)(() => {
		const blockPrintAndSaveShortcuts = (e) => {
			const key = e.key.toLowerCase();
			if ((e.ctrlKey || e.metaKey) && (key === "p" || key === "s" || key === "u")) {
				e.preventDefault();
				e.stopPropagation();
				return;
			}
			if (e.key === "PrintScreen") e.preventDefault();
		};
		window.addEventListener("keydown", blockPrintAndSaveShortcuts, { capture: true });
		return () => {
			window.removeEventListener("keydown", blockPrintAndSaveShortcuts, { capture: true });
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "ebook min-h-screen select-none bg-[#F6F1E7] font-marathi text-[#111827]",
		onContextMenu: (e) => e.preventDefault(),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "print:hidden",
			children: [
				unlocked && license && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					"aria-hidden": "true",
					className: "no-print pointer-events-none fixed bottom-3 right-3 z-30 select-none rounded bg-white/75 px-2.5 py-1 text-xs font-medium text-[#133322]/50 backdrop-blur-[1px]",
					children: ["Licensed to: ", license.mobile || license.email || license.paymentId]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
					className: "no-print relative z-20 border-b border-[#F59E0B]/35 bg-[#133322] text-white shadow-md",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mx-auto flex max-w-[218mm] flex-col gap-1.5 px-3 py-2 sm:gap-2 sm:px-4 sm:py-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-1.5 sm:gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-nowrap items-center gap-1.5 overflow-x-auto sm:gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: "https://gavranfarm.in",
										target: "_blank",
										rel: "noopener noreferrer",
										className: "inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-full bg-white/10 px-2 py-1 text-xs font-bold text-white underline-offset-4 transition hover:bg-white/20 hover:underline sm:rounded-lg sm:px-3.5 sm:py-1.5 sm:text-sm",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "← मुख्य वेबसाईट" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "hidden sm:inline",
											children: "(gavranfarm.in)"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/",
										className: "inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-full border border-white/25 px-2 py-1 text-xs font-semibold text-white/90 underline-offset-4 transition hover:bg-white/10 hover:underline sm:rounded-lg sm:px-3 sm:py-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": "true",
												children: "📘"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "hidden sm:inline",
												children: "ई-बुक"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "मुखपृष्ठ" })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PWAInstallButton, {})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex w-full flex-wrap items-center gap-1.5 sm:w-auto sm:gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfflineStatusBadge, {}), unlocked ? license && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1 rounded-full border border-[#FDE047]/40 bg-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#FDE047] sm:px-3 sm:py-1 sm:text-xs",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, {
										className: "size-3.5 shrink-0",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"स्वागत आहे, ",
										license.name?.trim() || "GavRan वाचक",
										" • PRO वाचक"
									] })]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:items-center",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: RAZORPAY_LINKS.ebook,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-lg bg-[#F59E0B] px-2.5 py-1.5 text-xs font-extrabold text-[#133322] shadow transition hover:bg-[#D97706] sm:px-4 sm:py-1.5 sm:text-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
												className: "size-3.5 shrink-0",
												"aria-hidden": "true"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "sm:hidden",
												children: "₹99 खरेदी करा"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "hidden sm:inline",
												children: "₹99 भरून खरेदी करा"
											})
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: openUnlockPopup,
										className: "inline-flex cursor-pointer items-center justify-center gap-1 whitespace-nowrap rounded-lg bg-[#15803D] px-2.5 py-1.5 text-xs font-bold text-white shadow transition hover:opacity-90 sm:px-4 sm:py-1.5 sm:text-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, {
												className: "size-3.5 shrink-0",
												"aria-hidden": "true"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "sm:hidden",
												children: "अनलॉक करा"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "hidden sm:inline",
												children: "ई-बुक अनलॉक करा (Unlock E-Book)"
											})
										]
									})]
								})]
							})]
						}), !unlocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden w-full text-xs opacity-90 sm:block",
							children: "फक्त धडा 1 मोफत वाचण्यासाठी खुला आहे. पेमेंट केल्यानंतर 'ई-बुक अनलॉक करा' वर नाव, मोबाईल नंबर व Razorpay Payment ID टाका."
						})]
					})
				}),
				unlocked && license && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UnlockedBanner, {
					license,
					showGreeting: false
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EbookFlipReader, {
					coverSrc: file_0000000086908211a64ccbcdb0f72060_default,
					logoSrc: IMG_20261121_WA0000_3__default,
					supportEmail: SUPPORT_EMAIL,
					unlocked,
					license,
					onOpenUnlock: openUnlockPopup
				}),
				buyProduct && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuyModal, {
					product: buyProduct,
					onClose: () => setBuyProduct(null)
				}),
				showUnlockModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UnlockModal, {
					blockedDirectUnlock: manualUnlockRequired,
					onClose: closeUnlockModal,
					onOpenPayment: () => {
						closeUnlockModal();
						setBuyProduct(EBOOK);
					}
				}),
				pendingActivation && !unlocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActivateEbookModal, {
					plan: pendingPlan,
					onActivate: activateEbook,
					onClose: dismissPendingActivation
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "hidden print:flex print:min-h-screen print:items-center print:justify-center print:p-8 print:text-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-2xl border-2 border-[#133322] p-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xl font-extrabold text-[#133322]",
					children: "🔒 GavRan Farm ई-बुक सुरक्षित इन-ॲप वाचनासाठी संरक्षित आहे."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-[#3D5245]",
					children: "हे ई-बुक डाउनलोड किंवा प्रिंट करता येत नाही. कृपया होम स्क्रीनवर सेव्ह करून थेट ॲपमध्ये ऑफलाइन वाचा."
				})]
			})
		})]
	});
}
var rootRouteChildren = {
	IndexRoute: Route$4.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$2
	}),
	DemoRoute: Route$1.update({
		id: "/demo",
		path: "/demo",
		getParentRoute: () => Route$2
	}),
	EbookPrintRoute: Route.update({
		id: "/ebook-print",
		path: "/ebook-print",
		getParentRoute: () => Route$2
	}),
	GuideRoute: Route$3.update({
		id: "/guide",
		path: "/guide",
		getParentRoute: () => Route$2
	})
};
var routeTree = Route$2._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
