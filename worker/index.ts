// The only code of this site that runs on request. Everything else is a plain
// file from `out/`. No npm packages on purpose: nothing here needs updating.
//
// POST /api/contact  → checks the input and the Turnstile token, mails the
// team and, best effort, a confirmation to the sender.
import { infoMail, welcomeMail, type Mail, type ContactRequest } from "./mail.ts";

export type Env = {
  ASSETS: { fetch(request: Request): Promise<Response> };
  CONTACT_LIMIT: { limit(options: { key: string }): Promise<{ success: boolean }> };
  /** Secrets, set with `wrangler secret put` or in the dashboard. */
  RESEND_API_KEY?: string;
  TURNSTILE_SECRET_KEY?: string;
  /** Plain settings from wrangler.jsonc. */
  MAIL_FROM: string;
  MAIL_TO: string;
};

type Context = { waitUntil(promise: Promise<unknown>): void };

const MAX_BODY = 10_000;

const reply = (status: number, message: string) =>
  new Response(JSON.stringify({ message }), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
  });

const text = (value: unknown, min: number, max: number): string | null => {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length >= min && trimmed.length <= max ? trimmed : null;
};

// Names end up in a mail to an address the sender chose, so they must not be
// able to carry a link or a second line.
const name = (value: unknown): string | null => {
  const result = text(value, 2, 40);
  return result && !/[<>@/\\\p{Cc}]|www\./iu.test(result) ? result : null;
};

/** Returns the cleaned request, or null if any field is invalid. */
export function parse(input: unknown): ContactRequest | null {
  if (typeof input !== "object" || input === null) return null;
  const data = input as Record<string, unknown>;
  const firstname = name(data.firstname);
  const lastname = name(data.lastname);
  const email = text(data.email, 3, 120);
  const telephoneNumber = text(data.telephoneNumber, 0, 20);
  const message = text(data.message, 0, 1000);
  if (firstname === null || lastname === null || email === null || telephoneNumber === null || message === null) return null;
  if (!/^[^\s@<>",;:\\()[\]]+@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i.test(email)) return null;
  return { firstname, lastname, email, telephoneNumber, message, lang: data.lang === "en" ? "en" : "de" };
}

async function isHuman(token: unknown, ip: string, secret: string): Promise<boolean> {
  if (typeof token !== "string" || token === "" || token.length > 2048) return false;
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret, response: token, remoteip: ip }),
    signal: AbortSignal.timeout(10_000),
  });
  const result = (await res.json()) as { success?: boolean };
  return result.success === true;
}

async function send(env: Env, to: string, mail: Mail): Promise<void> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: env.MAIL_FROM, to: [to], subject: mail.subject, html: mail.html }),
    signal: AbortSignal.timeout(10_000),
  });
  // Only the status: the response can contain the address of the sender.
  if (!res.ok) throw new Error(`Resend answered ${res.status}`);
}

async function contact(request: Request, env: Env, ctx: Context): Promise<Response> {
  if (request.method !== "POST") return reply(405, "Method not allowed");
  if (request.headers.get("Origin") !== new URL(request.url).origin) return reply(403, "Forbidden");
  if (!env.RESEND_API_KEY || !env.TURNSTILE_SECRET_KEY) {
    console.error("RESEND_API_KEY or TURNSTILE_SECRET_KEY is not set");
    return reply(500, "Not configured");
  }

  const ip = request.headers.get("CF-Connecting-IP") ?? "unknown";
  if (!(await env.CONTACT_LIMIT.limit({ key: ip })).success) return reply(429, "Too many requests");

  if (Number(request.headers.get("Content-Length") ?? 0) > MAX_BODY) return reply(413, "Too large");
  const raw = await request.text();
  if (raw.length > MAX_BODY) return reply(413, "Too large");
  let input: unknown;
  try {
    input = JSON.parse(raw);
  } catch {
    return reply(400, "Invalid request");
  }
  const data = parse(input);
  if (!data) return reply(400, "Invalid request");

  try {
    if (!(await isHuman((input as { token?: unknown }).token, ip, env.TURNSTILE_SECRET_KEY))) return reply(403, "Verification failed");
    // The notification to the team has to succeed …
    await send(env, env.MAIL_TO, infoMail(data));
  } catch (error) {
    console.error("contact form:", error instanceof Error ? error.message : "unknown error");
    return reply(502, "Mail could not be sent");
  }
  // … the confirmation to the sender is best effort.
  ctx.waitUntil(
    send(env, data.email, welcomeMail(data.firstname, data.lang)).catch((error: Error) => console.error("confirmation:", error.message))
  );
  return reply(200, "Sent");
}

const worker = {
  async fetch(request: Request, env: Env, ctx: Context): Promise<Response> {
    if (new URL(request.url).pathname === "/api/contact") return contact(request, env, ctx);
    // Anything else that is not a file: the matching 404.html.
    return env.ASSETS.fetch(request);
  },
};

export default worker;
