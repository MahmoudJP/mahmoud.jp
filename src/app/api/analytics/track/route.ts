import { NextRequest, NextResponse } from "next/server";
import { analyticsPage, analyticsReferrer } from "@/lib/analytics-policy";
import { createVisitorId, trackPageView } from "@/lib/analytics-store";
import { siteUrl } from "@/lib/site";

export const runtime = "nodejs";

function getDevice(userAgent: string) {
  if (/ipad|tablet/i.test(userAgent)) return "Tablet";
  if (/mobile|iphone|android/i.test(userAgent)) return "Mobile";
  return userAgent ? "Desktop" : "Other";
}

export async function POST(req: NextRequest) {
  const done = () => new NextResponse(null, { status: 204 });
  const salt = process.env.ANALYTICS_SALT?.trim();
  if (process.env.ENABLE_PUBLIC_ANALYTICS !== "1" || !salt || salt.length < 32) return done();
  const siteOrigin = process.env.ANALYTICS_ORIGIN?.trim() || new URL(siteUrl).origin;
  if (req.headers.get("origin") !== siteOrigin) return done();
  if (req.headers.get("sec-gpc") === "1" || req.headers.get("dnt") === "1") return done();

  try {
    const reader = req.body?.getReader();
    if (!reader) return done();
    const decoder = new TextDecoder();
    let bytes = 0;
    let text = "";
    for (;;) {
      const { value, done: complete } = await reader.read();
      if (complete) break;
      bytes += value.byteLength;
      if (bytes > 4096) {
        await reader.cancel();
        return done();
      }
      text += decoder.decode(value, { stream: true });
    }
    const body = JSON.parse(text + decoder.decode()) as { path?: unknown; referrer?: unknown } | null;
    const path = analyticsPage(body?.path);
    if (!path) return done();
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim().slice(0, 64) || "unknown";
    const userAgent = req.headers.get("user-agent")?.slice(0, 512) || "";
    const country = req.headers.get("x-vercel-ip-country");
    await trackPageView({
      path,
      referrer: analyticsReferrer(body?.referrer, siteOrigin),
      country: country && /^[A-Z]{2}$/.test(country) ? country : "Unknown",
      device: getDevice(userAgent),
      visitorId: createVisitorId({ ip, userAgent, salt }),
    });
  } catch {
    // Analytics must not interrupt a visit.
  }
  return done();
}
