import { Resend } from "resend";

export const portfolioMailbox =
  process.env.PORTFOLIO_MAIL_TO?.trim() || "m@mahmoud.jp";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.length <= 200 &&
    emailPattern.test(value.trim()) &&
    !/[\r\n]/.test(value)
  );
}

export async function sendPortfolioMail({
  replyTo,
  subject,
  text,
}: {
  replyTo: string;
  subject: string;
  text: string;
}) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "mahmoud.jp <noreply@mahmoud.jp>";

  if (!apiKey) {
    return { ok: false as const, code: "EMAIL_NOT_CONFIGURED" as const };
  }

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to: portfolioMailbox,
    replyTo,
    subject,
    text,
  });

  if (error) {
    console.error("Portfolio email delivery failed", error);
    return { ok: false as const, code: "SEND_FAILED" as const };
  }

  return { ok: true as const };
}
