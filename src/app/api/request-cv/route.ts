import { NextRequest, NextResponse } from "next/server";
import { isValidEmail, sendPortfolioMail } from "@/lib/portfolio-mail";
import { checkPortfolioRateLimit } from "@/lib/portfolio-rate-limit";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const { email, message, website } = await req.json();

    // Honeypot: silently accept bots without sending.
    if (website) return NextResponse.json({ ok: true });

    if (!isValidEmail(email)) {
      return NextResponse.json({ error: "INVALID_EMAIL" }, { status: 400 });
    }
    if (
      typeof message !== "undefined" &&
      (typeof message !== "string" || message.length > 1000)
    ) {
      return NextResponse.json({ error: "INVALID_INPUT" }, { status: 400 });
    }

    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";
    if (!(await checkPortfolioRateLimit("request-cv", ip))) {
      return NextResponse.json(
        { error: "RATE_LIMITED" },
        { status: 429, headers: { "Retry-After": "3600" } },
      );
    }

    const note = typeof message === "string" && message.trim() ? message.trim() : "(no message)";
    const result = await sendPortfolioMail({
      replyTo: email.trim(),
      subject: `CV request from ${email.trim()}`,
      text: `Someone requested your CV via mahmoud.jp.\n\nEmail: ${email}\n\nMessage:\n${note}`,
    });

    if (!result.ok) {
      const status = result.code === "EMAIL_NOT_CONFIGURED" ? 503 : 502;
      return NextResponse.json({ error: result.code }, { status });
    }

    return NextResponse.json(
      { ok: true },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  }
}
