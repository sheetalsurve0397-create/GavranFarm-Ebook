//#region node_modules/.nitro/vite/services/ssr/index.js
var lastCapturedError;
var TTL_MS = 5e3;
function record(error) {
	lastCapturedError = {
		error,
		at: Date.now()
	};
}
var CAUSE_DEPTH_LIMIT = 5;
var DESCRIPTION_LENGTH_LIMIT = 8e3;
function describeError(error) {
	const parts = [];
	let current = error;
	for (let depth = 0; depth < CAUSE_DEPTH_LIMIT && current != null; depth++) {
		if (!(current instanceof Error)) {
			parts.push(typeof current === "string" ? current : safeStringify(current));
			break;
		}
		const label = depth === 0 ? "" : "caused by: ";
		const status = describeStatus(current);
		parts.push(`${label}${current.stack ?? `${current.name}: ${current.message}`}${status}`);
		current = current.cause;
	}
	return parts.join("\n").slice(0, DESCRIPTION_LENGTH_LIMIT);
}
function describeStatus(error) {
	const { status, statusCode } = error;
	const value = status ?? statusCode;
	return typeof value === "number" ? ` (status ${value})` : "";
}
function safeStringify(value) {
	try {
		return JSON.stringify(value) ?? String(value);
	} catch {
		return String(value);
	}
}
function isErrorLike(value) {
	return value instanceof Error;
}
var originalConsoleError = console.error.bind(console);
console.error = (...args) => {
	originalConsoleError(...args.map((arg) => {
		if (!isErrorLike(arg)) return arg;
		record(arg);
		return describeError(arg);
	}));
};
if (typeof globalThis.addEventListener === "function") {
	globalThis.addEventListener("error", (event) => record(event.error ?? event));
	globalThis.addEventListener("unhandledrejection", (event) => record(event.reason));
}
function consumeLastCapturedError() {
	if (!lastCapturedError) return void 0;
	if (Date.now() - lastCapturedError.at > TTL_MS) {
		lastCapturedError = void 0;
		return;
	}
	const { error } = lastCapturedError;
	lastCapturedError = void 0;
	return error;
}
function renderErrorPage() {
	return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>This page didn't load</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body { font: 15px/1.5 system-ui, -apple-system, sans-serif; background: #fafafa; color: #111; display: grid; place-items: center; min-height: 100vh; margin: 0; padding: 1.5rem; }
      .card { max-width: 28rem; width: 100%; text-align: center; padding: 2rem; }
      h1 { font-size: 1.25rem; margin: 0 0 0.5rem; }
      p { color: #4b5563; margin: 0 0 1.5rem; }
      .actions { display: flex; gap: 0.5rem; justify-content: center; flex-wrap: wrap; }
      a, button { padding: 0.5rem 1rem; border-radius: 0.375rem; font: inherit; cursor: pointer; text-decoration: none; border: 1px solid transparent; }
      .primary { background: #111; color: #fff; }
      .secondary { background: #fff; color: #111; border-color: #d1d5db; }
    </style>
  </head>
  <body>
    <div class="card">
      <h1>This page didn't load</h1>
      <p>Something went wrong on our end. You can try refreshing or head back home.</p>
      <div class="actions">
        <button class="primary" onclick="location.reload()">Try again</button>
        <a class="secondary" href="/">Go home</a>
      </div>
    </div>
  </body>
</html>`;
}
var serverEntryPromise;
async function getServerEntry() {
	if (!serverEntryPromise) serverEntryPromise = import("./server-DGbQoLfx.mjs").then((m) => m.default ?? m);
	return serverEntryPromise;
}
function normalizeMobile(raw) {
	return raw.replace(/[\s-]/g, "").trim();
}
function isValidMobile(raw) {
	return /^\d{10}$/.test(normalizeMobile(raw));
}
function isValidEmail(raw) {
	return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw.trim());
}
function computeYearlyProCode(mobile) {
	return `PRO${Number.parseInt(mobile.slice(-4), 10) * 3}`;
}
function isMonthlyProCode(code) {
	return /^GF\d+$/i.test(code.trim());
}
function isValidYearlyCodeFormat(code) {
	const match = /^PRO(\d{1,6})$/i.exec(code.trim());
	if (!match) return false;
	const num = Number.parseInt(match[1] ?? "", 10);
	return Number.isFinite(num) && num >= 0 && num <= 29997 && num % 3 === 0;
}
function isValidRazorpayPaymentId(raw) {
	const id = raw.trim();
	return /^pay_[A-Za-z0-9]{6,}$/.test(id);
}
async function queryMainAppProDatabase(payload) {
	const mobile = payload.mobile ? normalizeMobile(payload.mobile) : "";
	const email = payload.email ? payload.email.trim().toLowerCase() : "";
	const code = (payload.proCode || payload.paymentId || "").trim();
	const customLookupUrl = process.env["GAVRANFARM_PRO_LOOKUP_URL"]?.trim();
	if (customLookupUrl) try {
		const headers = { "content-type": "application/json" };
		const apiKey = process.env["GAVRANFARM_APP_API_KEY"]?.trim();
		if (apiKey) headers["authorization"] = `Bearer ${apiKey}`;
		const res = await fetch(customLookupUrl, {
			method: "POST",
			headers,
			body: JSON.stringify({
				mobile: mobile || void 0,
				email: email || void 0,
				code: code || void 0
			})
		});
		if (res.ok) {
			const data = await res.json();
			if (data.active && data.plan === "yearly") return {
				ok: true,
				plan: "yearly",
				source: "app_database",
				mobile: data.mobile || mobile || void 0,
				email: data.email || email || void 0,
				code: data.code || code || (mobile ? computeYearlyProCode(mobile) : "YEARLY-PRO"),
				name: data.name
			};
			if (data.active && data.plan === "monthly") return {
				ok: false,
				error: "तुमचा सक्रिय प्लॅन मासिक PRO (₹99) आहे. मोफत ई-बुक फक्त ₹799 वार्षिक PRO प्लॅनसोबत उपलब्ध आहे."
			};
		}
	} catch (err) {
		console.warn("[verify-pro-unlock] Main app lookup failed:", err);
	}
	const supabaseUrl = process.env["GAVRANFARM_SUPABASE_URL"]?.trim().replace(/\/+$/, "");
	const supabaseKey = process.env["GAVRANFARM_SUPABASE_SERVICE_ROLE_KEY"]?.trim() || process.env["GAVRANFARM_SUPABASE_ANON_KEY"]?.trim();
	if (supabaseUrl && supabaseKey && (mobile || email || code)) for (const table of [
		"pro_subscriptions",
		"subscriptions",
		"profiles"
	]) try {
		const filters = [];
		if (mobile && isValidMobile(mobile)) filters.push(`mobile.eq.${encodeURIComponent(mobile)}`);
		if (email && isValidEmail(email)) filters.push(`email.eq.${encodeURIComponent(email)}`);
		if (code) filters.push(`code.eq.${encodeURIComponent(code)}`);
		if (filters.length === 0) continue;
		const queryUrl = `${supabaseUrl}/rest/v1/${table}?or=(${filters.join(",")})&select=*&limit=5`;
		const res = await fetch(queryUrl, { headers: {
			apikey: supabaseKey,
			authorization: `Bearer ${supabaseKey}`
		} });
		if (!res.ok) continue;
		const rows = await res.json();
		if (!Array.isArray(rows) || rows.length === 0) continue;
		const now = Date.now();
		const activeYearly = rows.find((row) => {
			const isYearly = row.plan === "yearly";
			const exp = row.expires_at ?? row.expiresAt;
			const notExpired = !exp || Date.parse(exp) > now;
			const isActive = row.active === true || row.status === "active" || !("active" in row) && !("status" in row);
			return isYearly && isActive && notExpired;
		});
		if (activeYearly) return {
			ok: true,
			plan: "yearly",
			source: "app_database",
			mobile: activeYearly.mobile || mobile || void 0,
			email: activeYearly.email || email || void 0,
			code: activeYearly.code || activeYearly.payment_id || code || (mobile ? computeYearlyProCode(mobile) : "YEARLY-PRO"),
			name: activeYearly.name
		};
		if (rows.find((row) => row.plan === "monthly")) return {
			ok: false,
			error: "तुमचा सक्रिय प्लॅन मासिक PRO (₹99) आहे. मोफत ई-बुक फक्त ₹799 वार्षिक PRO प्लॅनसोबत उपलब्ध आहे."
		};
	} catch (err) {
		console.warn(`[verify-pro-unlock] Supabase query on ${table} failed:`, err);
	}
	return null;
}
async function verifyProUnlock(payload) {
	const mobile = payload.mobile ? normalizeMobile(payload.mobile) : "";
	const email = payload.email ? payload.email.trim().toLowerCase() : "";
	const code = (payload.proCode || payload.paymentId || "").trim();
	if (mobile && !isValidMobile(mobile)) return {
		ok: false,
		error: "कृपया वैध 10 अंकी मोबाईल नंबर टाका (उदा. 9876543210)."
	};
	if (email && !isValidEmail(email)) return {
		ok: false,
		error: "कृपया वैध ईमेल पत्ता टाका (उदा. name@gmail.com)."
	};
	if (!mobile && !email && !code) return {
		ok: false,
		error: "कृपया नोंदणीकृत मोबाईल नंबर, ईमेल किंवा PRO अनलॉक कोड टाका."
	};
	if (code && isMonthlyProCode(code)) return {
		ok: false,
		error: "हा मासिक PRO (₹99) कोड आहे. मोफत ई-बुक फक्त ₹799 वार्षिक PRO प्लॅनसोबत उपलब्ध आहे."
	};
	const dbMatch = await queryMainAppProDatabase({
		mobile,
		email,
		proCode: code
	});
	if (dbMatch) return dbMatch;
	if (code && /^PRO/i.test(code)) {
		if (mobile) {
			const expected = computeYearlyProCode(mobile);
			if (code.toUpperCase() !== expected) return {
				ok: false,
				error: "हा PRO कोड तुमच्या मोबाईल नंबरशी जुळत नाही. कृपया app.gavranfarm.in मधील ₹799 वार्षिक PRO कोड तपासा."
			};
			return {
				ok: true,
				plan: "yearly",
				source: "pro_code",
				mobile,
				email: email || void 0,
				code: expected
			};
		}
		if (isValidYearlyCodeFormat(code)) return {
			ok: true,
			plan: "yearly",
			source: "pro_code",
			email: email || void 0,
			code: code.toUpperCase()
		};
		return {
			ok: false,
			error: "अवैध PRO अनलॉक कोड! कृपया app.gavranfarm.in मधील वैध वार्षिक PRO कोड (उदा. PRO9630) टाका."
		};
	}
	if (code && isValidRazorpayPaymentId(code)) return {
		ok: true,
		plan: "yearly",
		source: "payment_id",
		mobile: mobile || void 0,
		email: email || void 0,
		code
	};
	if (code) return {
		ok: false,
		error: "कृपया वैध वार्षिक PRO कोड (उदा. PRO9630) किंवा Razorpay Payment ID (pay_...) टाका."
	};
	return {
		ok: false,
		error: "तुमचा ₹799 वार्षिक PRO प्लॅन डेटाबेसमध्ये सापडला नाही. कृपया तुमचा PRO अनलॉक कोड (उदा. PRO...) किंवा Payment ID टाका."
	};
}
async function handleVerifyProRequest(request) {
	try {
		let payload = {};
		if (request.method === "POST") payload = await request.json().catch(() => ({}));
		else if (request.method === "GET") {
			const url = new URL(request.url);
			payload = {
				mobile: url.searchParams.get("mobile") ?? void 0,
				email: url.searchParams.get("email") ?? void 0,
				proCode: url.searchParams.get("proCode") ?? void 0,
				paymentId: url.searchParams.get("paymentId") ?? void 0
			};
		} else return Response.json({
			ok: false,
			error: "Method not allowed"
		}, { status: 405 });
		const result = await verifyProUnlock(payload);
		return Response.json(result, {
			status: result.ok ? 200 : 400,
			headers: { "cache-control": "no-store" }
		});
	} catch (err) {
		console.error("[verify-pro-unlock] Unexpected error:", err);
		return Response.json({
			ok: false,
			error: "पडताळणी करताना तांत्रिक अडचण आली. कृपया पुन्हा प्रयत्न करा."
		}, { status: 500 });
	}
}
function isAllowedOutboundWebhookUrl(rawUrl) {
	try {
		const parsed = new URL(rawUrl);
		if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return false;
		const host = parsed.hostname.toLowerCase();
		if (host === "localhost" || host === "127.0.0.1" || host === "0.0.0.0" || host === "::1" || host.startsWith("169.254.") || host.startsWith("10.") || host.startsWith("192.168.") || /^172\.(1[6-9]|2\d|3[01])\./.test(host)) return false;
		return true;
	} catch {
		return false;
	}
}
async function handleActivateEbookRequest(request) {
	if (request.method !== "POST") return Response.json({
		ok: false,
		error: "Method not allowed"
	}, { status: 405 });
	try {
		const body = await request.json().catch(() => ({}));
		const cleanName = typeof body.name === "string" ? body.name.trim().slice(0, 120) : "";
		const cleanMobile = typeof body.mobile === "string" ? normalizeMobile(body.mobile) : "";
		const cleanPlan = body.plan === "ebook" ? "ebook" : "pro799";
		const cleanPaymentId = typeof body.paymentId === "string" && isValidRazorpayPaymentId(body.paymentId) ? body.paymentId.trim() : void 0;
		if (cleanName.length < 2) return Response.json({
			ok: false,
			error: "कृपया तुमचे पूर्ण नाव लिहा."
		}, { status: 400 });
		if (!isValidMobile(cleanMobile)) return Response.json({
			ok: false,
			error: "कृपया वैध 10 अंकी मोबाईल नंबर टाका (उदा. 9876543210)."
		}, { status: 400 });
		const lead = {
			name: cleanName,
			mobile: cleanMobile,
			plan: cleanPlan,
			payment_id: cleanPaymentId,
			source: "ebook.gavranfarm.in",
			activated_at: (/* @__PURE__ */ new Date()).toISOString()
		};
		const tasks = [];
		const webhookUrl = process.env["GAVRANFARM_LEADS_WEBHOOK_URL"]?.trim();
		if (webhookUrl && isAllowedOutboundWebhookUrl(webhookUrl)) tasks.push(fetch(webhookUrl, {
			method: "POST",
			headers: { "content-type": "application/json" },
			body: JSON.stringify(lead),
			signal: AbortSignal.timeout(4e3)
		}).then(() => void 0).catch((err) => {
			console.warn("[activate-ebook] Webhook delivery failed:", err);
		}));
		const supabaseUrl = process.env["GAVRANFARM_SUPABASE_URL"]?.trim().replace(/\/+$/, "");
		const supabaseKey = process.env["GAVRANFARM_SUPABASE_SERVICE_ROLE_KEY"]?.trim() || process.env["GAVRANFARM_SUPABASE_ANON_KEY"]?.trim();
		const rawTable = process.env["GAVRANFARM_SUPABASE_LEADS_TABLE"]?.trim() || "ebook_leads";
		const leadsTable = /^[a-zA-Z0-9_]+$/.test(rawTable) ? rawTable : "ebook_leads";
		if (supabaseUrl && supabaseKey && isAllowedOutboundWebhookUrl(supabaseUrl)) tasks.push(fetch(`${supabaseUrl}/rest/v1/${leadsTable}`, {
			method: "POST",
			headers: {
				"content-type": "application/json",
				apikey: supabaseKey,
				authorization: `Bearer ${supabaseKey}`,
				prefer: "return=minimal"
			},
			body: JSON.stringify(lead),
			signal: AbortSignal.timeout(4e3)
		}).then(() => void 0).catch((err) => {
			console.warn("[activate-ebook] Supabase lead insert failed:", err);
		}));
		await Promise.allSettled(tasks);
		return Response.json({
			ok: true,
			activated: true
		}, {
			status: 200,
			headers: { "cache-control": "no-store" }
		});
	} catch (err) {
		console.error("[activate-ebook] Unexpected error:", err);
		return Response.json({
			ok: false,
			error: "नोंदणी करताना तांत्रिक अडचण आली. कृपया पुन्हा प्रयत्न करा."
		}, { status: 500 });
	}
}
async function normalizeCatastrophicSsrResponse(response) {
	if (response.status < 500) return response;
	if (!(response.headers.get("content-type") ?? "").includes("application/json")) return response;
	const body = await response.clone().text();
	if (!isH3SwallowedErrorBody(body)) return response;
	console.error(consumeLastCapturedError() ?? /* @__PURE__ */ new Error(`h3 swallowed SSR error: ${body}`));
	return new Response(renderErrorPage(), {
		status: 500,
		headers: { "content-type": "text/html; charset=utf-8" }
	});
}
function isH3SwallowedErrorBody(body) {
	try {
		const payload = JSON.parse(body);
		return payload.unhandled === true && payload.message === "HTTPError";
	} catch {
		return false;
	}
}
var server_default = { async fetch(request, env, ctx) {
	try {
		const url = new URL(request.url);
		if (url.pathname === "/api/verify-pro-unlock") return await handleVerifyProRequest(request);
		if (url.pathname === "/api/activate-ebook") return await handleActivateEbookRequest(request);
		return await normalizeCatastrophicSsrResponse(await (await getServerEntry()).fetch(request, env, ctx));
	} catch (error) {
		console.error(error);
		return new Response(renderErrorPage(), {
			status: 500,
			headers: { "content-type": "text/html; charset=utf-8" }
		});
	}
} };
//#endregion
export { server_default as default, renderErrorPage as t };
