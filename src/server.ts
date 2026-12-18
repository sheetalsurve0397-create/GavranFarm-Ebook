import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

type ProVerifyPayload = {
  mobile?: string | undefined;
  email?: string | undefined;
  proCode?: string | undefined;
  paymentId?: string | undefined;
};

type ProLookupSuccess = {
  ok: true;
  plan: "yearly";
  source: "app_database" | "pro_code" | "payment_id";
  mobile?: string | undefined;
  email?: string | undefined;
  code: string;
  name?: string | undefined;
};

type ProLookupResult = ProLookupSuccess | { ok: false; error: string };

function normalizeMobile(raw: string): string {
  return raw.replace(/[\s-]/g, "").trim();
}

function isValidMobile(raw: string): boolean {
  return /^\d{10}$/.test(normalizeMobile(raw));
}

function isValidEmail(raw: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw.trim());
}

function computeYearlyProCode(mobile: string): string {
  const last4 = Number.parseInt(mobile.slice(-4), 10);
  return `PRO${last4 * 3}`;
}

function isMonthlyProCode(code: string): boolean {
  return /^GF\d+$/i.test(code.trim());
}

function isValidYearlyCodeFormat(code: string): boolean {
  const match = /^PRO(\d{1,6})$/i.exec(code.trim());
  if (!match) return false;
  const num = Number.parseInt(match[1] ?? "", 10);
  return Number.isFinite(num) && num >= 0 && num <= 29997 && num % 3 === 0;
}

function isValidRazorpayPaymentId(raw: string): boolean {
  const id = raw.trim();
  return /^pay_[A-Za-z0-9]{6,}$/.test(id);
}

async function queryMainAppProDatabase(payload: ProVerifyPayload): Promise<ProLookupResult | null> {
  const mobile = payload.mobile ? normalizeMobile(payload.mobile) : "";
  const email = payload.email ? payload.email.trim().toLowerCase() : "";
  const code = (payload.proCode || payload.paymentId || "").trim();

  // 1. Optional direct HTTP lookup endpoint on app.gavranfarm.in
  const customLookupUrl = process.env["GAVRANFARM_PRO_LOOKUP_URL"]?.trim();
  if (customLookupUrl) {
    try {
      const headers: Record<string, string> = { "content-type": "application/json" };
      const apiKey = process.env["GAVRANFARM_APP_API_KEY"]?.trim();
      if (apiKey) headers["authorization"] = `Bearer ${apiKey}`;

      const res = await fetch(customLookupUrl, {
        method: "POST",
        headers,
        body: JSON.stringify({
          mobile: mobile || undefined,
          email: email || undefined,
          code: code || undefined,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          active?: boolean;
          plan?: string;
          mobile?: string;
          email?: string;
          code?: string;
          name?: string;
          error?: string;
        };
        if (data.active && data.plan === "yearly") {
          return {
            ok: true,
            plan: "yearly",
            source: "app_database",
            mobile: data.mobile || mobile || undefined,
            email: data.email || email || undefined,
            code: data.code || code || (mobile ? computeYearlyProCode(mobile) : "YEARLY-PRO"),
            name: data.name,
          };
        }
        if (data.active && data.plan === "monthly") {
          return {
            ok: false,
            error:
              "तुमचा सक्रिय प्लॅन मासिक PRO (₹99) आहे. मोफत ई-बुक फक्त ₹799 वार्षिक PRO प्लॅनसोबत उपलब्ध आहे.",
          };
        }
      }
    } catch (err) {
      console.warn("[verify-pro-unlock] Main app lookup failed:", err);
    }
  }

  // 2. Optional Supabase user/plan database query shared with app.gavranfarm.in
  const supabaseUrl = process.env["GAVRANFARM_SUPABASE_URL"]?.trim().replace(/\/+$/, "");
  const supabaseKey =
    process.env["GAVRANFARM_SUPABASE_SERVICE_ROLE_KEY"]?.trim() ||
    process.env["GAVRANFARM_SUPABASE_ANON_KEY"]?.trim();

  if (supabaseUrl && supabaseKey && (mobile || email || code)) {
    const tables = ["pro_subscriptions", "subscriptions", "profiles"];
    for (const table of tables) {
      try {
        const filters: string[] = [];
        if (mobile && isValidMobile(mobile))
          filters.push(`mobile.eq.${encodeURIComponent(mobile)}`);
        if (email && isValidEmail(email)) filters.push(`email.eq.${encodeURIComponent(email)}`);
        if (code) filters.push(`code.eq.${encodeURIComponent(code)}`);
        if (filters.length === 0) continue;

        const queryUrl = `${supabaseUrl}/rest/v1/${table}?or=(${filters.join(",")})&select=*&limit=5`;
        const res = await fetch(queryUrl, {
          headers: {
            apikey: supabaseKey,
            authorization: `Bearer ${supabaseKey}`,
          },
        });
        if (!res.ok) continue;

        const rows = (await res.json()) as Array<{
          plan?: string;
          active?: boolean;
          status?: string;
          expires_at?: string;
          expiresAt?: string;
          mobile?: string;
          email?: string;
          code?: string;
          payment_id?: string;
          name?: string;
        }>;
        if (!Array.isArray(rows) || rows.length === 0) continue;

        const now = Date.now();
        const activeYearly = rows.find((row) => {
          const isYearly = row.plan === "yearly";
          const exp = row.expires_at ?? row.expiresAt;
          const notExpired = !exp || Date.parse(exp) > now;
          const isActive =
            row.active === true ||
            row.status === "active" ||
            (!("active" in row) && !("status" in row));
          return isYearly && isActive && notExpired;
        });

        if (activeYearly) {
          return {
            ok: true,
            plan: "yearly",
            source: "app_database",
            mobile: activeYearly.mobile || mobile || undefined,
            email: activeYearly.email || email || undefined,
            code:
              activeYearly.code ||
              activeYearly.payment_id ||
              code ||
              (mobile ? computeYearlyProCode(mobile) : "YEARLY-PRO"),
            name: activeYearly.name,
          };
        }

        const activeMonthly = rows.find((row) => row.plan === "monthly");
        if (activeMonthly) {
          return {
            ok: false,
            error:
              "तुमचा सक्रिय प्लॅन मासिक PRO (₹99) आहे. मोफत ई-बुक फक्त ₹799 वार्षिक PRO प्लॅनसोबत उपलब्ध आहे.",
          };
        }
      } catch (err) {
        console.warn(`[verify-pro-unlock] Supabase query on ${table} failed:`, err);
      }
    }
  }

  return null;
}

async function verifyProUnlock(payload: ProVerifyPayload): Promise<ProLookupResult> {
  const mobile = payload.mobile ? normalizeMobile(payload.mobile) : "";
  const email = payload.email ? payload.email.trim().toLowerCase() : "";
  const code = (payload.proCode || payload.paymentId || "").trim();

  if (mobile && !isValidMobile(mobile)) {
    return { ok: false, error: "कृपया वैध 10 अंकी मोबाईल नंबर टाका (उदा. 9876543210)." };
  }
  if (email && !isValidEmail(email)) {
    return { ok: false, error: "कृपया वैध ईमेल पत्ता टाका (उदा. name@gmail.com)." };
  }
  if (!mobile && !email && !code) {
    return {
      ok: false,
      error: "कृपया नोंदणीकृत मोबाईल नंबर, ईमेल किंवा PRO अनलॉक कोड टाका.",
    };
  }

  if (code && isMonthlyProCode(code)) {
    return {
      ok: false,
      error: "हा मासिक PRO (₹99) कोड आहे. मोफत ई-बुक फक्त ₹799 वार्षिक PRO प्लॅनसोबत उपलब्ध आहे.",
    };
  }

  // Check main app (app.gavranfarm.in) user/plan database when configured
  const dbMatch = await queryMainAppProDatabase({ mobile, email, proCode: code });
  if (dbMatch) {
    return dbMatch;
  }

  // Deterministic app.gavranfarm.in Yearly PRO unlock code verification (PRO + last4*3)
  if (code && /^PRO/i.test(code)) {
    if (mobile) {
      const expected = computeYearlyProCode(mobile);
      if (code.toUpperCase() !== expected) {
        return {
          ok: false,
          error:
            "हा PRO कोड तुमच्या मोबाईल नंबरशी जुळत नाही. कृपया app.gavranfarm.in मधील ₹799 वार्षिक PRO कोड तपासा.",
        };
      }
      return {
        ok: true,
        plan: "yearly",
        source: "pro_code",
        mobile,
        email: email || undefined,
        code: expected,
      };
    }

    if (isValidYearlyCodeFormat(code)) {
      return {
        ok: true,
        plan: "yearly",
        source: "pro_code",
        email: email || undefined,
        code: code.toUpperCase(),
      };
    }

    return {
      ok: false,
      error:
        "अवैध PRO अनलॉक कोड! कृपया app.gavranfarm.in मधील वैध वार्षिक PRO कोड (उदा. PRO9630) टाका.",
    };
  }

  // Razorpay Payment ID for ₹799 Yearly PRO Plan
  if (code && isValidRazorpayPaymentId(code)) {
    return {
      ok: true,
      plan: "yearly",
      source: "payment_id",
      mobile: mobile || undefined,
      email: email || undefined,
      code,
    };
  }

  if (code) {
    return {
      ok: false,
      error: "कृपया वैध वार्षिक PRO कोड (उदा. PRO9630) किंवा Razorpay Payment ID (pay_...) टाका.",
    };
  }

  return {
    ok: false,
    error:
      "तुमचा ₹799 वार्षिक PRO प्लॅन डेटाबेसमध्ये सापडला नाही. कृपया तुमचा PRO अनलॉक कोड (उदा. PRO...) किंवा Payment ID टाका.",
  };
}

async function handleVerifyProRequest(request: Request): Promise<Response> {
  try {
    let payload: ProVerifyPayload = {};
    if (request.method === "POST") {
      payload = (await request.json().catch(() => ({}))) as ProVerifyPayload;
    } else if (request.method === "GET") {
      const url = new URL(request.url);
      payload = {
        mobile: url.searchParams.get("mobile") ?? undefined,
        email: url.searchParams.get("email") ?? undefined,
        proCode: url.searchParams.get("proCode") ?? undefined,
        paymentId: url.searchParams.get("paymentId") ?? undefined,
      };
    } else {
      return Response.json({ ok: false, error: "Method not allowed" }, { status: 405 });
    }

    const result = await verifyProUnlock(payload);
    return Response.json(result, {
      status: result.ok ? 200 : 400,
      headers: { "cache-control": "no-store" },
    });
  } catch (err) {
    console.error("[verify-pro-unlock] Unexpected error:", err);
    return Response.json(
      { ok: false, error: "पडताळणी करताना तांत्रिक अडचण आली. कृपया पुन्हा प्रयत्न करा." },
      { status: 500 },
    );
  }
}

function isAllowedOutboundWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "0.0.0.0" ||
      host === "::1" ||
      host.startsWith("169.254.") ||
      host.startsWith("10.") ||
      host.startsWith("192.168.") ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

async function handleActivateEbookRequest(request: Request): Promise<Response> {
  if (request.method !== "POST") {
    return Response.json({ ok: false, error: "Method not allowed" }, { status: 405 });
  }

  try {
    const body = (await request.json().catch(() => ({}))) as {
      name?: unknown;
      mobile?: unknown;
      plan?: unknown;
      paymentId?: unknown;
    };

    const cleanName = typeof body.name === "string" ? body.name.trim().slice(0, 120) : "";
    const cleanMobile = typeof body.mobile === "string" ? normalizeMobile(body.mobile) : "";
    const cleanPlan = body.plan === "ebook" ? "ebook" : "pro799";
    const cleanPaymentId =
      typeof body.paymentId === "string" && isValidRazorpayPaymentId(body.paymentId)
        ? body.paymentId.trim()
        : undefined;

    if (cleanName.length < 2) {
      return Response.json({ ok: false, error: "कृपया तुमचे पूर्ण नाव लिहा." }, { status: 400 });
    }
    if (!isValidMobile(cleanMobile)) {
      return Response.json(
        { ok: false, error: "कृपया वैध 10 अंकी मोबाईल नंबर टाका (उदा. 9876543210)." },
        { status: 400 },
      );
    }

    const lead = {
      name: cleanName,
      mobile: cleanMobile,
      plan: cleanPlan,
      payment_id: cleanPaymentId,
      source: "ebook.gavranfarm.in",
      activated_at: new Date().toISOString(),
    };

    const tasks: Array<Promise<void>> = [];

    const webhookUrl = process.env["GAVRANFARM_LEADS_WEBHOOK_URL"]?.trim();
    if (webhookUrl && isAllowedOutboundWebhookUrl(webhookUrl)) {
      tasks.push(
        fetch(webhookUrl, {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(lead),
          signal: AbortSignal.timeout(4000),
        })
          .then(() => undefined)
          .catch((err) => {
            console.warn("[activate-ebook] Webhook delivery failed:", err);
          }),
      );
    }

    const supabaseUrl = process.env["GAVRANFARM_SUPABASE_URL"]?.trim().replace(/\/+$/, "");
    const supabaseKey =
      process.env["GAVRANFARM_SUPABASE_SERVICE_ROLE_KEY"]?.trim() ||
      process.env["GAVRANFARM_SUPABASE_ANON_KEY"]?.trim();
    const rawTable = process.env["GAVRANFARM_SUPABASE_LEADS_TABLE"]?.trim() || "ebook_leads";
    const leadsTable = /^[a-zA-Z0-9_]+$/.test(rawTable) ? rawTable : "ebook_leads";

    if (supabaseUrl && supabaseKey && isAllowedOutboundWebhookUrl(supabaseUrl)) {
      tasks.push(
        fetch(`${supabaseUrl}/rest/v1/${leadsTable}`, {
          method: "POST",
          headers: {
            "content-type": "application/json",
            apikey: supabaseKey,
            authorization: `Bearer ${supabaseKey}`,
            prefer: "return=minimal",
          },
          body: JSON.stringify(lead),
          signal: AbortSignal.timeout(4000),
        })
          .then(() => undefined)
          .catch((err) => {
            console.warn("[activate-ebook] Supabase lead insert failed:", err);
          }),
      );
    }

    await Promise.allSettled(tasks);

    return Response.json(
      { ok: true, activated: true },
      { status: 200, headers: { "cache-control": "no-store" } },
    );
  } catch (err) {
    console.error("[activate-ebook] Unexpected error:", err);
    return Response.json(
      { ok: false, error: "नोंदणी करताना तांत्रिक अडचण आली. कृपया पुन्हा प्रयत्न करा." },
      { status: 500 },
    );
  }
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

// Hosting compresses every response at the edge. Never compress a body (gzip, brotli,
// CompressionStream) or set content-encoding here or in a server route: the body gets encoded
// twice and renders garbled.
export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const url = new URL(request.url);
      if (url.pathname === "/api/verify-pro-unlock") {
        return await handleVerifyProRequest(request);
      }
      if (url.pathname === "/api/activate-ebook") {
        return await handleActivateEbookRequest(request);
      }
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return await normalizeCatastrophicSsrResponse(response);
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
