import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { s as KeyRound } from "../_libs/lucide-react.mjs";
import { d as RAZORPAY_LINKS, h as UnlockModal, i as CHAPTERS, r as BuyModal, t as BRAND, y as useEbookUnlock } from "./MotionEffects-BPOvKSxd.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as UnlockedBanner, n as CHAPTER_PHOTOS, o as file_0000000086908211a64ccbcdb0f72060_default, r as EBOOK, t as ActivateEbookModal } from "./UnlockedBanner-Dy-1UquS.mjs";
import { t as Route } from "./guide-CpchP0KJ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/guide-CqwP_JE5.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function renderBlock(b, i) {
	if ("p" in b) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "my-3.5 text-[16.5px] leading-[1.9] text-[#111827]",
		children: b.p
	}, i);
	if ("h" in b) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
		className: "mt-6 text-lg font-bold text-[#0B2E21]",
		children: b.h
	}, i);
	if ("note" in b) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
		className: "my-3 italic text-[#1F2937]",
		children: [
			"(",
			b.note,
			")"
		]
	}, i);
	if ("ul" in b) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "my-3.5 list-disc space-y-2 pl-6 text-[16.5px] leading-[1.9] text-[#111827]",
		children: b.ul.map((x) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: x }, x))
	}, i);
	return null;
}
function Guide() {
	const { unlock } = Route.useSearch();
	const [open, setOpen] = (0, import_react.useState)(false);
	const [unlockOpen, setUnlockOpen] = (0, import_react.useState)(false);
	const { unlocked, license, pendingActivation, pendingPlan, manualUnlockRequired, dismissPendingActivation, dismissManualUnlockRequired, activateEbook } = useEbookUnlock(unlock);
	const showUnlockModal = unlockOpen || manualUnlockRequired && !unlocked;
	const closeUnlockModal = () => {
		setUnlockOpen(false);
		dismissManualUnlockRequired();
	};
	const ch1Photo = CHAPTER_PHOTOS[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "min-h-screen bg-[#FAF7F0] font-marathi text-[#133322]",
		children: [
			unlocked && license && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UnlockedBanner, { license }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
				className: "mx-auto max-w-3xl px-4 py-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "https://gavranfarm.in",
							target: "_blank",
							rel: "noopener noreferrer",
							className: "inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#133322] px-4 py-2 text-sm font-bold text-white shadow-sm underline-offset-4 transition hover:bg-[#1B432D] hover:underline",
							children: "← मुख्य वेबसाईट (gavranfarm.in)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: "inline-flex cursor-pointer items-center rounded-lg border border-[#E5D9C3] bg-white px-3.5 py-2 text-xs font-bold text-[#133322] shadow-xs underline-offset-4 transition hover:border-[#D97706] hover:underline",
							children: "📘 ई-बुक मुख्य पान"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-sm font-bold text-[#B45309]",
						children: "मोफत नमुना"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 grid gap-6 rounded-3xl border border-[#FDE047]/35 bg-gradient-to-br from-[#14532D] to-[#166534] p-6 text-[#FFFFFF] shadow-[0_18px_40px_-10px_rgba(20,83,45,0.45)] sm:grid-cols-[220px_minmax(0,1fr)] sm:items-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: file_0000000086908211a64ccbcdb0f72060_default,
							alt: "Gavran Farm ई-बुक कव्हर",
							width: 1024,
							height: 1536,
							fetchPriority: "high",
							className: "animate-cover-float mx-auto aspect-[2/3] w-52 rounded-xl border-2 border-[#FDE047]/45 object-contain shadow-2xl sm:w-full"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-3xl font-extrabold text-[#FFFFFF]",
									children: BRAND.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1.5 text-sm font-medium text-[#FFFFFF]/95",
									children: [
										"प्रकाशक: GavRan Farm (",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "https://gavranfarm.in",
											target: "_blank",
											rel: "noopener noreferrer",
											className: "cursor-pointer font-bold text-[#FDE047] underline-offset-4 transition hover:text-white hover:underline",
											children: BRAND.site
										}),
										")"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-3 inline-block rounded-full border border-[#FDE047]/40 bg-[#FDE047]/15 px-3 py-1 text-xs font-bold text-[#FDE047]",
									children: "📘 15 धड्यांची संपूर्ण मार्गदर्शिका"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 flex flex-wrap items-baseline gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[#FFFFFF]/70 line-through",
											children: "₹199"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-3xl font-extrabold text-[#FFFFFF]",
											children: "फक्त ₹99"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded-full bg-[#FDE047] px-3 py-1 text-xs font-extrabold text-[#14532D]",
											children: "50% OFF"
										})
									]
								}),
								!unlocked && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 space-y-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: RAZORPAY_LINKS.ebook,
										target: "_blank",
										rel: "noopener noreferrer",
										className: "group cta-shimmer flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#D97706] px-6 py-3 text-lg font-extrabold text-[#133322] shadow-lg transition-all duration-200 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:shadow-xl active:scale-[0.99]",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "₹99 भरून संपूर्ण ई-बुक खरेदी करा" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											className: "inline-block transition-transform duration-200 ease-out group-hover:translate-x-1.5",
											children: "→"
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										onClick: () => setUnlockOpen(true),
										className: "flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#FFFFFF]/35 bg-white/10 px-5 py-2.5 text-sm font-bold text-[#FFFFFF] transition hover:border-[#FDE047] hover:bg-white/15",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, {
											className: "size-4 shrink-0 text-[#FDE047]",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ई-बुक अनलॉक करा (Unlock E-Book)" })]
									})]
								})
							]
						})]
					}),
					CHAPTERS.slice(0, 1).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "mt-10 rounded-3xl border border-[#E5D9C3] bg-white p-6 shadow-sm sm:p-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold text-[#B45309]",
								children: "धडा 1"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-2xl font-extrabold text-[#0B2E21]",
								children: c.title
							}),
							ch1Photo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "chapter-photo-frame mt-4 aspect-video w-full shadow-md",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "ken-burns-motion",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: ch1Photo.src,
										alt: ch1Photo.alt,
										width: 1280,
										height: 720,
										referrerPolicy: "no-referrer",
										className: "chapter-photo-img"
									})
								})
							}),
							c.blocks.map(renderBlock)
						]
					}, c.title)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-12 rounded-2xl border-2 border-[#E5D9C3] bg-white p-6 text-center shadow-[0_10px_28px_-8px_rgba(19,51,34,0.12)]",
						children: unlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-lg font-bold text-[#133322]",
							children: "तुमचे सर्व 15 धडे अनलॉक आहेत!"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/ebook-print",
							className: "mt-4 inline-block rounded-xl bg-[#15803D] px-6 py-3 font-bold text-white shadow hover:bg-[#133322]",
							children: "संपूर्ण 15 धडे ऑफलाइन ॲपमध्ये वाचा →"
						})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-lg font-bold text-[#133322]",
							children: "उर्वरित 14 धडे (धडा 2 ते 15), तक्ते व नफा गणित वाचायचे आहे?"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-wrap justify-center gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: RAZORPAY_LINKS.ebook,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "group cta-shimmer inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#D97706] px-6 py-3 font-extrabold text-[#133322] shadow transition-all duration-200 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:shadow-lg",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "₹99 भरून खरेदी करा" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									className: "inline-block transition-transform duration-200 ease-out group-hover:translate-x-1.5",
									children: "→"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setUnlockOpen(true),
								className: "inline-flex items-center gap-2 rounded-xl border-2 border-[#E5D9C3] bg-[#FAF7F0] px-5 py-3 font-bold text-[#133322] transition hover:border-[#D97706] hover:bg-[#F6F1E7]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, {
									className: "size-4 shrink-0 text-[#D97706]",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ई-बुक अनलॉक करा (Unlock E-Book)" })]
							})]
						})] })
					})
				]
			}),
			open && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuyModal, {
				product: EBOOK,
				onClose: () => setOpen(false)
			}),
			showUnlockModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UnlockModal, {
				blockedDirectUnlock: manualUnlockRequired,
				onClose: closeUnlockModal,
				onOpenPayment: () => {
					closeUnlockModal();
					setOpen(true);
				}
			}),
			pendingActivation && !unlocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActivateEbookModal, {
				plan: pendingPlan,
				onActivate: activateEbook,
				onClose: dismissPendingActivation
			})
		]
	});
}
//#endregion
export { Guide as component };
