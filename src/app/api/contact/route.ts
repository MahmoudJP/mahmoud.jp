import { NextRequest, NextResponse } from "next/server";
import { isValidEmail, sendPortfolioMail } from "@/lib/portfolio-mail";
import { checkPortfolioRateLimit } from "@/lib/portfolio-rate-limit";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const { name, email, message, website } = await req.json();

    if (website) return NextResponse.json({ ok: true });

    if (
      typeof name !== "string" ||
      typeof email !== "string" ||
      typeof message !== "string" ||
      !name.trim() ||
      !isValidEmail(email) ||
      /[\r\n]/.test(name) ||
      message.trim().length < 5
    ) {
      return NextResponse.json({ error: "INVALID_INPUT" }, { status: 400 });
    }

    if (name.length > 100 || message.length > 500) {
      return NextResponse.json({ error: "INPUT_TOO_LONG" }, { status: 400 });
    }

    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";
    if (!(await checkPortfolioRateLimit("contact", ip))) {
      return NextResponse.json(
        { error: "RATE_LIMITED" },
        { status: 429, headers: { "Retry-After": "3600" } },
      );
    }

    const result = await sendPortfolioMail({
      replyTo: email.trim(),
      subject: `Portfolio message from ${name.trim()}`,
      text: `${message.trim()}\n\n---\nFrom: ${name.trim()} <${email.trim()}>`,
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
