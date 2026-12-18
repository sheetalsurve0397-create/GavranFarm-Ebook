import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { o as Lock, s as KeyRound } from "../_libs/lucide-react.mjs";
import { d as RAZORPAY_LINKS, g as VACCINES, h as UnlockModal, i as CHAPTERS, m as Reveal, r as BuyModal, t as BRAND, u as MarqueeStrip, y as useEbookUnlock } from "./MotionEffects-BPOvKSxd.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as UnlockedBanner, i as StoreSection, n as CHAPTER_PHOTOS, o as file_0000000086908211a64ccbcdb0f72060_default, r as EBOOK, t as ActivateEbookModal } from "./UnlockedBanner-Dy-1UquS.mjs";
import { n as IMG_20261121_WA0000_3__default, r as Route, t as ChapterMedia } from "./ChapterMedia-DFypwfcQ.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DeEei_cI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TOTAL_PAGES = 4;
function extractFirstChapterHighlights() {
	const ch1 = CHAPTERS[0];
	let intro = "महाराष्ट्रात अस्सल गावरान कोंबड्या आणि गावरान अंड्यांना वर्षभर मोठी मागणी असते. चविष्ट व पौष्टिक असल्याने शहरी व ग्रामीण भागात याला दुप्पट दर मिळतो.";
	let benefits = [
		"कमी भांडवलात 100 ते 200 पिल्लांपासून सुरक्षित सुरुवात शक्य.",
		"उत्तम रोगप्रतिकारक शक्तीमुळे मरतूक अत्यंत कमी राहते.",
		"घरगुती, अझोला व मुक्त संचार खाद्यामुळे उत्पादन खर्च 30-40% वाचतो.",
		"एका कोंबडीपासून वर्षाला सुमारे 150 ते 180 अंडी उत्पादन मिळते."
	];
	if (ch1) {
		const pBlock = ch1.blocks.find((b) => "p" in b);
		if (pBlock) intro = pBlock.p;
		const ulBlock = ch1.blocks.find((b) => "ul" in b);
		if (ulBlock && ulBlock.ul.length > 0) benefits = ulBlock.ul;
	}
	return {
		intro,
		benefits
	};
}
function HeroFlipBook({ coverSrc, unlocked, onUnlockOrBuy, onOpenReader }) {
	const [page, setPage] = (0, import_react.useState)(0);
	const [autoPlaying, setAutoPlaying] = (0, import_react.useState)(true);
	const [flipAnim, setFlipAnim] = (0, import_react.useState)(null);
	const [tilt, setTilt] = (0, import_react.useState)({
		rx: 2.5,
		ry: -11,
		active: false
	});
	const timerRef = (0, import_react.useRef)(null);
	const animCounterRef = (0, import_react.useRef)(0);
	const touchStartRef = (0, import_react.useRef)(null);
	const pointerStartRef = (0, import_react.useRef)(null);
	const lastSwipeAtRef = (0, import_react.useRef)(0);
	const bookRef = (0, import_react.useRef)(null);
	const { intro: ch1Intro, benefits: ch1Benefits } = extractFirstChapterHighlights();
	(0, import_react.useEffect)(() => {
		return () => {
			if (timerRef.current !== null) window.clearTimeout(timerRef.current);
		};
	}, []);
	const triggerTurn = (targetPage, dir, leafPage) => {
		if (timerRef.current !== null) window.clearTimeout(timerRef.current);
		animCounterRef.current += 1;
		setFlipAnim({
			dir,
			leafPage,
			key: animCounterRef.current
		});
		setPage(targetPage);
		timerRef.current = window.setTimeout(() => {
			setFlipAnim(null);
			timerRef.current = null;
		}, 620);
	};
	(0, import_react.useEffect)(() => {
		if (!autoPlaying) return;
		if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
		const autoTimer = window.setTimeout(() => {
			if (page < 3) triggerTurn(page + 1, "next", page);
			else triggerTurn(0, "prev", 0);
		}, 3500);
		return () => {
			window.clearTimeout(autoTimer);
		};
	}, [autoPlaying, page]);
	const goNext = () => {
		if (page >= 3) return;
		triggerTurn(page + 1, "next", page);
	};
	const goPrev = () => {
		if (page <= 0) return;
		triggerTurn(page - 1, "prev", page - 1);
	};
	const goToPage = (target) => {
		if (target === page || target < 0 || target >= TOTAL_PAGES) return;
		if (target > page) triggerTurn(target, "next", page);
		else triggerTurn(target, "prev", target);
	};
	const handleOpenReader = () => {
		if (onOpenReader) {
			onOpenReader();
			return;
		}
		if (page < 3) triggerTurn(page + 1, "next", page);
		else triggerTurn(0, "prev", 0);
	};
	const handleBookTap = () => {
		if (Date.now() - lastSwipeAtRef.current < 350) return;
		if (page === 0 && onOpenReader) {
			onOpenReader();
			return;
		}
		if (page < 3) triggerTurn(page + 1, "next", page);
		else triggerTurn(0, "prev", 0);
	};
	const updateTiltFromClientPoint = (clientX, clientY) => {
		const el = bookRef.current;
		if (!el) return;
		if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
		const rect = el.getBoundingClientRect();
		if (rect.width <= 0 || rect.height <= 0) return;
		const nx = Math.max(-1, Math.min(1, (clientX - rect.left) / rect.width * 2 - 1));
		const ny = Math.max(-1, Math.min(1, (clientY - rect.top) / rect.height * 2 - 1));
		const baseRy = page === 0 ? -9 : -2;
		setTilt({
			rx: Number(((page === 0 ? 2 : 0) - ny * 9).toFixed(2)),
			ry: Number((baseRy + nx * 12).toFixed(2)),
			active: true
		});
	};
	const resetTilt = () => {
		setTilt({
			rx: page === 0 ? 2.5 : .5,
			ry: page === 0 ? -11 : -3,
			active: false
		});
	};
	const handleTouchStart = (e) => {
		const touch = e.touches[0];
		if (!touch) return;
		touchStartRef.current = {
			x: touch.clientX,
			y: touch.clientY
		};
		updateTiltFromClientPoint(touch.clientX, touch.clientY);
	};
	const handleTouchMove = (e) => {
		const touch = e.touches[0];
		if (!touch) return;
		updateTiltFromClientPoint(touch.clientX, touch.clientY);
	};
	const handleTouchEnd = (e) => {
		resetTilt();
		const start = touchStartRef.current;
		touchStartRef.current = null;
		const touch = e.changedTouches[0];
		if (!start || !touch) return;
		const dx = touch.clientX - start.x;
		const dy = touch.clientY - start.y;
		if (Math.abs(dx) >= 36 && Math.abs(dx) > Math.abs(dy) * 1.1) {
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
	const handlePointerMove = (e) => {
		if (e.pointerType === "touch") return;
		updateTiltFromClientPoint(e.clientX, e.clientY);
	};
	const handlePointerUp = (e) => {
		if (e.pointerType === "touch") return;
		const start = pointerStartRef.current;
		pointerStartRef.current = null;
		if (!start) return;
		const dx = e.clientX - start.x;
		const dy = e.clientY - start.y;
		if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy) * 1.15) {
			lastSwipeAtRef.current = Date.now();
			if (dx < 0) goNext();
			else goPrev();
		}
	};
	const bookStyle = {
		"--book-rx": `${tilt.active ? tilt.rx : page === 0 ? 2.5 : .5}deg`,
		"--book-ry": `${tilt.active ? tilt.ry : page === 0 ? -11 : -3}deg`,
		"--book-scale": tilt.active ? "1.025" : "1"
	};
	const renderPageFace = (pageIdx, isLeaf = false) => {
		if (pageIdx === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "group relative h-full w-full cursor-pointer overflow-hidden rounded-xl bg-gradient-to-br from-[#14532D] to-[#166534] ring-1 ring-inset ring-[#FDE047]/45",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: coverSrc,
					alt: "Gavran Farm ई-बुक कव्हर",
					width: 1024,
					height: 1536,
					fetchPriority: isLeaf ? void 0 : "high",
					draggable: false,
					className: "h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
				}),
				!isLeaf && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": "true",
					className: "flipbook-gold-shimmer pointer-events-none"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": "true",
					className: "flipbook-spine-sheen pointer-events-none absolute inset-0"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": "true",
					className: "pointer-events-none absolute inset-y-0 left-3 w-px bg-[#FDE047]/25"
				})
			]
		});
		if (pageIdx === 1) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-[#E5D9C3] bg-[#FAF8F2] p-3.5 text-[#133322] sm:p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": "true",
					className: "flipbook-spine-sheen pointer-events-none absolute inset-0 opacity-45"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 flex items-center justify-between border-b border-[#E5D9C3] pb-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] font-bold tracking-wide text-[#B45309]",
						children: "अनुक्रमणिका • पान 2/4"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[10px] font-bold text-[#15803D]",
						children: "15 धडे"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "relative z-10 mt-2 text-base font-extrabold text-[#133322] sm:text-lg",
					children: "या पुस्तकात काय आहे?"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "relative z-10 mt-2 min-h-0 flex-1 space-y-1 overflow-y-auto pr-1 text-[11px] leading-snug sm:text-xs",
					children: CHAPTERS.map((chapter, idx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-start justify-between gap-1.5 border-b border-[#E5D9C3]/55 pb-0.5 last:border-b-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex min-w-0 items-start gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "shrink-0 font-extrabold text-[#D97706]",
								children: [idx + 1, "."]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "min-w-0 font-semibold text-[#133322]",
								children: chapter.title
							})]
						}), idx === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: (e) => {
								e.stopPropagation();
								goToPage(2);
							},
							className: "shrink-0 rounded bg-[#15803D]/15 px-1.5 py-0.5 text-[9px] font-extrabold text-[#15803D] transition hover:bg-[#15803D]/25",
							children: "मोफत वाचा →"
						}) : unlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/ebook-print",
							hash: `dhada-${idx + 1}`,
							onClick: (e) => e.stopPropagation(),
							className: "shrink-0 rounded bg-[#15803D]/15 px-1.5 py-0.5 text-[9px] font-extrabold text-[#15803D] transition hover:bg-[#15803D]/25",
							children: "वाचा →"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
							className: "mt-0.5 size-3 shrink-0 text-[#D97706]",
							"aria-hidden": "true"
						})]
					}, chapter.title))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 mt-2 flex items-center justify-between border-t border-[#E5D9C3] pt-1.5 text-[10px] font-semibold text-[#475569]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "GavRan Farm ई-बुक प्रिव्ह्यू" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-bold text-[#D97706]",
						children: "पुढील पान: धडा 1 उतारा →"
					})]
				})
			]
		});
		if (pageIdx === 2) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-[#E5D9C3] bg-[#FAF8F2] p-3.5 text-[#133322] sm:p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": "true",
					className: "flipbook-spine-sheen pointer-events-none absolute inset-0 opacity-45"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 flex items-center justify-between border-b border-[#E5D9C3] pb-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] font-bold tracking-wide text-[#B45309]",
						children: "धडा 1 नमुना • पान 3/4"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded bg-[#15803D]/15 px-1.5 py-0.5 text-[10px] font-extrabold text-[#15803D]",
						children: "मोफत वाचा"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "relative z-10 mt-2 text-base font-extrabold leading-snug text-[#133322] sm:text-lg",
					children: "गावरान कुक्कुटपालन परिचय व फायदे"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 mt-2 min-h-0 flex-1 space-y-2.5 overflow-y-auto pr-1 text-[11.5px] leading-relaxed sm:text-xs",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "rounded-lg border border-[#E5D9C3] bg-white p-2.5 font-medium text-[#111827] shadow-xs",
						children: ch1Intro
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-lg border-l-4 border-[#D97706] bg-[#FEF3C7]/45 p-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[11px] font-extrabold text-[#92400E]",
							children: "✅ गावरान कुक्कुटपालनाचे प्रमुख फायदे:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-1.5 space-y-1.5 text-[11px] leading-snug text-[#111827]",
							children: ch1Benefits.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-start gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									"aria-hidden": "true",
									className: "mt-0.5 shrink-0 font-bold text-[#15803D]",
									children: "•"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item })]
							}, item))
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 mt-2 flex items-center justify-between border-t border-[#E5D9C3] pt-1.5 text-[10px] font-semibold text-[#475569]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "अस्सल शेतकरी अनुभव" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-bold text-[#D97706]",
						children: "पुढील पान: लसीकरण तक्ता →"
					})]
				})
			]
		});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-[#E5D9C3] bg-[#FAF8F2] p-3.5 text-[#133322] sm:p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": "true",
					className: "flipbook-spine-sheen pointer-events-none absolute inset-0 opacity-45"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 flex items-center justify-between border-b border-[#E5D9C3] pb-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[11px] font-bold tracking-wide text-[#B45309]",
						children: "नमुना तक्ता • पान 4/4"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[10px] font-extrabold text-[#133322]",
						children: "धडा 7 मधून"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "relative z-10 mt-2 text-sm font-extrabold leading-snug text-[#133322] sm:text-base",
					children: "नमुना लसीकरण वेळापत्रक (Vaccination Chart)"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 mt-2 min-h-0 flex-1 overflow-y-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
						className: "w-full border-collapse overflow-hidden rounded-lg border border-[#E5D9C3] text-left text-[10px] leading-tight sm:text-[11px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "bg-[#133322] text-white",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-2 py-1.5 font-bold",
									children: "वयोगट"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-2 py-1.5 font-bold",
									children: "लस"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
									className: "px-2 py-1.5 font-bold",
									children: "पद्धत"
								})
							]
						}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: VACCINES.map(([age, name, method], rowIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: rowIdx % 2 === 0 ? "bg-white" : "bg-[#FAF7F0]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border-t border-[#E5D9C3] px-2 py-1 font-bold text-[#133322]",
									children: age
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border-t border-[#E5D9C3] px-2 py-1 font-semibold text-[#92400E]",
									children: name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "border-t border-[#E5D9C3] px-2 py-1 text-[#111827]",
									children: method
								})
							]
						}, name)) })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-[10.5px] font-semibold leading-snug text-[#1F2937]",
						children: "असेच सर्व 15 धडे, शेड आराखडा व 100 पिल्लांचे नफा गणित संपूर्ण ई-बुकमध्ये वाचा."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative z-20 mt-2 border-t border-[#E5D9C3] pt-2.5",
					onClick: (e) => e.stopPropagation(),
					children: unlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/ebook-print",
						className: "cta-shimmer flex w-full items-center justify-center rounded-lg bg-gradient-to-r from-[#15803D] to-[#166534] px-3 py-2.5 text-center text-xs font-extrabold text-white shadow-md transition hover:brightness-110 sm:text-sm",
						children: "संपूर्ण पुस्तक वाचा (अनलॉक झाले आहे) →"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: (e) => {
							e.stopPropagation();
							onUnlockOrBuy();
						},
						className: "cta-shimmer w-full rounded-lg bg-gradient-to-r from-[#F59E0B] to-[#D97706] px-3 py-2.5 text-center text-xs font-extrabold text-[#133322] shadow-lg transition hover:-translate-y-0.5 hover:brightness-105 active:scale-[0.99] sm:text-sm",
						children: "संपूर्ण पुस्तक वाचण्यासाठी ₹99 मध्ये अनलॉक करा"
					})
				})
			]
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex w-full flex-col items-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flipbook-stage w-full max-w-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `flipbook-float-wrap ${tilt.active ? "flipbook-tilting" : ""}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						ref: bookRef,
						role: "region",
						"aria-label": "ई-बुक झलक (Interactive 3D Flip-Book Preview)",
						tabIndex: 0,
						style: bookStyle,
						onClick: handleBookTap,
						onTouchStart: handleTouchStart,
						onTouchMove: handleTouchMove,
						onTouchEnd: handleTouchEnd,
						onTouchCancel: () => {
							touchStartRef.current = null;
							resetTilt();
						},
						onPointerDown: handlePointerDown,
						onPointerMove: handlePointerMove,
						onPointerLeave: resetTilt,
						onPointerUp: handlePointerUp,
						onPointerCancel: () => {
							pointerStartRef.current = null;
							resetTilt();
						},
						onKeyDown: (e) => {
							if (e.key === "ArrowRight" || e.key === "Enter" || e.key === " ") {
								e.preventDefault();
								handleBookTap();
							} else if (e.key === "ArrowLeft") {
								e.preventDefault();
								goPrev();
							}
						},
						className: `flipbook-book relative aspect-[2/3] w-full cursor-pointer touch-pan-y select-none rounded-xl ring-1 ring-[#FDE047]/45 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FDE047] ${tilt.active ? "flipbook-tilting" : ""} ${page === 0 ? "" : "flipbook-book-reading"}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								"aria-hidden": "true",
								className: "flipbook-paper-stack"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "relative z-10 h-full w-full",
								children: renderPageFace(page)
							}),
							flipAnim && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								"aria-hidden": "true",
								className: "flipbook-under-shadow pointer-events-none absolute inset-0 z-15 rounded-xl"
							}, `shadow-${flipAnim.key}`),
							flipAnim && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								"aria-hidden": "true",
								className: `pointer-events-none absolute inset-0 z-20 ${flipAnim.dir === "next" ? "flipbook-leaf-next" : "flipbook-leaf-prev"}`,
								children: [renderPageFace(flipAnim.leafPage, true), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "flipbook-crease-shadow pointer-events-none absolute inset-0 rounded-xl" })]
							}, flipAnim.key)
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"aria-hidden": "true",
					className: "flipbook-ground-shadow"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: handleOpenReader,
				className: "flipbook-prompt-pulse mt-4 inline-flex cursor-pointer items-center justify-center rounded-xl border border-[#FDE047]/55 bg-[#0D2619]/80 px-4 py-2 text-center text-xs font-bold text-[#FDE047] transition hover:scale-[1.02] hover:border-[#FDE047] hover:bg-[#14532D] sm:text-sm",
				children: "📖 पुस्तक उघडण्यासाठी कव्हरवर क्लिक करा (Tap cover to open)"
			}),
			page > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-center text-[11px] font-semibold text-[#FAF7F0]/85",
				children: "← डावीकडे किंवा उजवीकडे स्वाइप करून पान उलटा →"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-3.5 flex w-full max-w-sm items-center justify-between gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: goPrev,
						disabled: page === 0,
						className: "inline-flex items-center gap-1 rounded-lg border border-[#FAF7F0]/35 bg-white/10 px-3 py-2 text-xs font-bold text-[#FAF7F0] transition hover:border-[#FDE047] hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "मागील पान ←" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col items-center gap-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs font-bold text-[#FAF7F0]/90",
								"aria-live": "polite",
								children: [
									"पान ",
									page + 1,
									"/4"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-center gap-1.5",
								children: [
									0,
									1,
									2,
									3
								].map((dotIdx) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									"aria-label": `पान ${dotIdx + 1} वर जा`,
									"aria-current": page === dotIdx ? "page" : void 0,
									onClick: () => goToPage(dotIdx),
									className: `h-2 rounded-sm transition-all ${page === dotIdx ? "w-5 bg-[#FDE047]" : "w-2 bg-[#FAF7F0]/35 hover:bg-[#FAF7F0]/65"}`
								}, dotIdx))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									setAutoPlaying((prev) => !prev);
								},
								className: "mt-0.5 text-[10px] font-semibold text-[#FDE047]/90 underline-offset-2 hover:underline",
								children: autoPlaying ? "⏸ ऑटो थांबवा" : "▶ ऑटो सुरू करा"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: goNext,
						disabled: page === 3,
						className: "inline-flex items-center gap-1 rounded-lg border border-[#F59E0B]/70 bg-[#F59E0B]/18 px-3 py-2 text-xs font-extrabold text-[#FDE047] transition hover:bg-[#F59E0B] hover:text-[#133322] disabled:cursor-not-allowed disabled:opacity-40 sm:text-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "पुढचे पान →" })
					})
				]
			})
		]
	});
}
function Index() {
	const { unlock } = Route.useSearch();
	const navigate = Route.useNavigate();
	const [product, setProduct] = (0, import_react.useState)(null);
	const [unlockOpen, setUnlockOpen] = (0, import_react.useState)(false);
	const { unlocked, license, pendingActivation, pendingPlan, manualUnlockRequired, dismissPendingActivation, dismissManualUnlockRequired, activateEbook } = useEbookUnlock(unlock);
	const showUnlockModal = unlockOpen || manualUnlockRequired && !unlocked;
	const closeUnlockModal = () => {
		setUnlockOpen(false);
		dismissManualUnlockRequired();
	};
	const openEbookReader = () => {
		navigate({ to: "/ebook-print" });
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "min-h-screen bg-[#FAF7F0] font-marathi text-[#133322]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "bg-gradient-to-br from-[#14532D] to-[#166534] text-white",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "mx-auto flex max-w-5xl items-center justify-between px-4 py-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex items-center gap-3",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: IMG_20261121_WA0000_3__default,
								alt: "GavRan Farm",
								width: 72,
								height: 72,
								className: "h-18 w-18 rounded-full shadow-md ring-2 ring-[#FDE047]/75 transition-transform duration-200 hover:scale-105"
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "https://gavranfarm.in",
							target: "_blank",
							rel: "noopener noreferrer",
							className: "cursor-pointer text-sm font-semibold text-[#FDE047] underline-offset-4 transition hover:text-white hover:underline",
							children: BRAND.site
						})]
					}),
					unlocked && license && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UnlockedBanner, { license }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "relative mx-auto grid max-w-5xl gap-10 overflow-hidden px-4 py-10 md:grid-cols-2 md:items-center md:py-14",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								"aria-hidden": "true",
								className: "animate-hero-banner pointer-events-none absolute -right-16 -top-12 h-80 w-80 rounded-full bg-[#FDE047]/15 blur-3xl"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "relative flex justify-center",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroFlipBook, {
									coverSrc: file_0000000086908211a64ccbcdb0f72060_default,
									unlocked,
									onOpenReader: openEbookReader,
									onUnlockOrBuy: () => setProduct(EBOOK)
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
									className: "text-3xl font-extrabold leading-snug text-[#FFFFFF] md:text-4xl",
									children: BRAND.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-lg font-bold text-[#FDE047]",
									children: BRAND.subtitle
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-3 text-[#FFFFFF]",
									children: [
										"प्रकाशक: GavRan Farm (",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
											href: "https://gavranfarm.in",
											target: "_blank",
											rel: "noopener noreferrer",
											className: "cursor-pointer font-semibold text-[#FDE047] underline-offset-4 transition hover:text-white hover:underline",
											children: BRAND.site
										}),
										")"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
									className: "mt-5 space-y-2 text-[#FAF7F0]",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "✅ 10 अस्सल गावरान व देशी जाती (सोनाली, सातपुडा, कावेरी, कडकनाथ…)" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "✅ संपूर्ण लसीकरण वेळापत्रक" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "✅ 100 पिल्लांचा खर्च व नफा तक्ता" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "✅ ऋतुमानानुसार व्यवस्थापन, हर्बल उपचार, उबवणी व शासकीय योजना" })
									]
								}),
								unlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-7 flex flex-col items-start gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "inline-flex items-center gap-1.5 rounded-full border border-[#86EFAC]/45 bg-[#15803D]/35 px-3 py-1 text-xs font-extrabold text-[#DCFCE7]",
										children: "✅ खरेदी केलेले (PRO अनलॉक)"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/ebook-print",
										className: "group inline-flex items-center gap-2 rounded-xl bg-[#15803D] px-7 py-3.5 text-base font-extrabold text-white shadow-xl ring-2 ring-[#FDE047]/65 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#166534] hover:shadow-2xl active:scale-[0.99] sm:text-lg",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "📖 संपूर्ण ई-बुक वाचा (सर्व 15 धडे खुले)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											"aria-hidden": "true",
											className: "inline-block text-[#FDE047] transition-transform duration-200 ease-out group-hover:translate-x-1.5",
											children: "→"
										})]
									})]
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-7 flex flex-wrap gap-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: RAZORPAY_LINKS.ebook,
											target: "_blank",
											rel: "noopener noreferrer",
											className: "group cta-shimmer inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#F59E0B] to-[#D97706] px-8 py-3.5 text-lg font-extrabold text-[#133322] shadow-xl transition-all duration-200 ease-out hover:-translate-y-1 hover:scale-[1.02] hover:shadow-2xl active:scale-[0.99]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "आत्ताच खरेदी करा — ₹99" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": "true",
												className: "inline-block transition-transform duration-200 ease-out group-hover:translate-x-1.5",
												children: "→"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => setUnlockOpen(true),
											className: "group inline-flex items-center gap-2 rounded-lg border-2 border-[#FAF7F0]/45 bg-white/10 px-5 py-3 text-base font-bold text-white transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-[#F59E0B] hover:bg-white/15 hover:shadow-md active:scale-[0.99]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(KeyRound, {
												className: "size-4 shrink-0 text-[#F59E0B]",
												"aria-hidden": "true"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ई-बुक अनलॉक करा (Unlock E-Book)" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
											to: "/ebook-print",
											className: "group inline-flex items-center gap-2 rounded-lg border-2 border-[#F59E0B]/80 bg-[#133322] px-6 py-3 text-lg font-bold text-[#FAF7F0] shadow-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:bg-[#F59E0B]/15 hover:shadow-md active:scale-[0.99]",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "📘 ई-बुक वाचा (धडा 1 मोफत)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												"aria-hidden": "true",
												className: "inline-block text-[#F59E0B] transition-transform duration-200 ease-out group-hover:translate-x-1.5",
												children: "→"
											})]
										})
									]
								})
							] })
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MarqueeStrip, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoreSection, {
				unlocked,
				onBuy: setProduct,
				onUnlock: unlocked ? void 0 : () => setUnlockOpen(true)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mx-auto max-w-5xl px-4 py-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mb-5 flex flex-wrap items-center justify-between gap-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl font-extrabold text-[#133322]",
						children: unlocked ? "15 धडे (सर्व धडे अनलॉक झाले आहेत)" : "15 धडे (धडा 1 मोफत • धडा 2 ते 15 लॉक)"
					})
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "grid gap-3.5 sm:grid-cols-2",
					children: CHAPTERS.map((c, i) => {
						const thumb = CHAPTER_PHOTOS[i];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delayMs: i % 6 * 55,
							children: i === 0 || unlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/ebook-print",
								hash: `dhada-${i + 1}`,
								className: "group flex items-center justify-between gap-3 rounded-xl border border-[#E5D9C3] bg-white p-3 font-bold text-[#133322] shadow-[0_6px_20px_-6px_rgba(19,51,34,0.1)] transition-all duration-200 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:border-[#D97706] hover:shadow-[0_14px_28px_-8px_rgba(19,51,34,0.18)] active:scale-[0.99]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex min-w-0 items-center gap-3",
									children: [thumb && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "chapter-photo-frame block h-14 w-20 shrink-0 rounded-lg sm:h-16 sm:w-24",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChapterMedia, {
											media: thumb,
											variant: "thumb",
											lazy: true
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "min-w-0 leading-snug",
										children: [
											i + 1,
											". ",
											c.title
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex shrink-0 items-center gap-1 rounded-md bg-[#15803D]/12 px-2.5 py-0.5 text-xs font-extrabold text-[#15803D]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: i === 0 && !unlocked ? "मोफत वाचा" : "वाचा" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										className: "inline-block transition-transform duration-200 ease-out group-hover:translate-x-1",
										children: "→"
									})]
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: RAZORPAY_LINKS.ebook,
								target: "_blank",
								rel: "noopener noreferrer",
								"aria-label": `${i + 1}. ${c.title} — लॉक केलेला धडा`,
								className: "group flex w-full items-center justify-between gap-3 rounded-xl border border-[#E5D9C3] bg-white p-3 text-left font-semibold text-[#133322] shadow-[0_6px_20px_-6px_rgba(19,51,34,0.1)] transition-all duration-200 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:border-[#D97706] hover:shadow-[0_14px_28px_-8px_rgba(19,51,34,0.18)] active:scale-[0.99]",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex min-w-0 items-center gap-3",
									children: [thumb && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "chapter-photo-frame block h-14 w-20 shrink-0 rounded-lg sm:h-16 sm:w-24",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChapterMedia, {
											media: thumb,
											variant: "thumb",
											lazy: true
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "min-w-0 leading-snug",
										children: [
											i + 1,
											". ",
											c.title
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "inline-flex shrink-0 items-center justify-center rounded-md bg-[#F59E0B]/15 p-1.5 text-[#D97706]",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {
										className: "size-4 shrink-0",
										"aria-hidden": "true"
									})
								})]
							})
						}) }, c.title);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
				className: "border-t-4 border-[#F59E0B] bg-[#133322] py-8 text-center text-sm text-[#FAF7F0]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-semibold text-[#F59E0B]",
					children: ["© 2026 GavRan Farm • ", BRAND.author]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-white/90",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "https://gavranfarm.in",
							target: "_blank",
							rel: "noopener noreferrer",
							className: "cursor-pointer font-semibold text-[#F59E0B] underline-offset-4 transition hover:text-[#FCD34D] hover:underline",
							children: BRAND.site
						}),
						" ",
						"| WhatsApp: ",
						BRAND.whatsapp
					]
				})]
			}),
			product && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BuyModal, {
				product,
				onClose: () => setProduct(null)
			}),
			showUnlockModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(UnlockModal, {
				blockedDirectUnlock: manualUnlockRequired,
				onClose: closeUnlockModal,
				onOpenPayment: () => {
					closeUnlockModal();
					setProduct(EBOOK);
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
export { Index as component };
