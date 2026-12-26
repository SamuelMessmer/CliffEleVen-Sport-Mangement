// `npm test`. Every outgoing request is stubbed: no mail is ever sent.
import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import worker, { parse, type Env } from "./index.ts";
import { infoMail, welcomeMail } from "./mail.ts";

const valid = {
  firstname: " Jonas ",
  lastname: "O'Neil",
  email: "jonas@example.com",
  telephoneNumber: "",
  message: "Hallo,\n<script>alert(1)</script>",
  lang: "en",
  token: "token",
};

let sent: { to: string[]; subject: string; html: string; from: string }[];
let human: boolean;
let resendStatus: number;
let limited: boolean;
let background: Promise<unknown>[];

beforeEach(() => {
  sent = [];
  background = [];
  human = true;
  resendStatus = 200;
  limited = false;
  console.error = () => {};
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    if (url.endsWith("/siteverify")) return Response.json({ success: human });
    assert.equal(url, "https://api.resend.com/emails");
    if (resendStatus === 200) sent.push(JSON.parse(String(init.body)));
    return new Response("{}", { status: resendStatus });
  }) as typeof fetch;
});

const env = (): Env => ({
  ASSETS: { fetch: async () => new Response("asset", { status: 404 }) },
  CONTACT_LIMIT: { limit: async () => ({ success: !limited }) },
  RESEND_API_KEY: "test",
  TURNSTILE_SECRET_KEY: "test",
  MAIL_FROM: "from@example.com",
  MAIL_TO: "team@example.com",
});

const post = async (body: unknown, options: { env?: Partial<Env>; origin?: string; method?: string } = {}) => {
  const method = options.method ?? "POST";
  const res = await worker.fetch(
    new Request("https://site.test/api/contact", {
      method,
      headers: { Origin: options.origin ?? "https://site.test" },
      body: method === "GET" ? undefined : typeof body === "string" ? body : JSON.stringify(body),
    }),
    { ...env(), ...options.env },
    { waitUntil: (promise) => background.push(promise) }
  );
  await Promise.all(background);
  return res.status;
};

test("a valid request mails the team first, then the sender", async () => {
  assert.equal(await post(valid), 200);
  assert.deepEqual(sent.map((m) => m.to[0]), ["team@example.com", "jonas@example.com"]);
  assert.equal(sent[1].subject, "Welcome, Jonas!");
  assert.equal(sent[0].from, "from@example.com");
});

test("nothing is sent when a check fails", async () => {
  assert.equal(await post(valid, { origin: "https://evil.test" }), 403);
  assert.equal(await post(valid, { method: "GET" }), 405);
  assert.equal(await post("{"), 400);
  assert.equal(await post("null"), 400);
  assert.equal(await post("x".repeat(10_001)), 413);
  assert.equal(await post({ ...valid, token: undefined }), 403);
  assert.equal(await post(valid, { env: { RESEND_API_KEY: undefined } }), 500);
  assert.equal(await post(valid, { env: { TURNSTILE_SECRET_KEY: undefined } }), 500);
  human = false;
  assert.equal(await post(valid), 403);
  human = true;
  limited = true;
  assert.equal(await post(valid), 429);
  assert.equal(sent.length, 0);
});

test("a failing mail service is reported", async () => {
  resendStatus = 500;
  assert.equal(await post(valid), 502);
});

test("fields are validated", () => {
  assert.ok(parse(valid));
  for (const wrong of [
    { firstname: "J" },
    { firstname: "x".repeat(41) },
    { firstname: "evil.com/x" },
    { firstname: "www.evil.com" },
    { lastname: "a\nb" },
    { lastname: 5 },
    { email: "jonas" },
    { email: "jonas@example" },
    { email: "a@b.de, c@d.de" },
    { email: "a@b.de\nBcc: c@d.de" },
    { telephoneNumber: "1".repeat(21) },
    { message: "x".repeat(1001) },
    { message: undefined },
  ])
    assert.equal(parse({ ...valid, ...wrong }), null, JSON.stringify(wrong));
  for (const email of ["a.b+c@sub.example.co.uk", "müller@example.com"]) assert.ok(parse({ ...valid, email }), email);
  assert.equal(parse({ ...valid, lang: "xx" })?.lang, "de");
});

test("form input is escaped in the mails", () => {
  const data = parse(valid)!;
  assert.ok(infoMail(data).html.includes("Hallo,<br>&lt;script&gt;alert(1)&lt;/script&gt;"));
  assert.ok(infoMail(data).html.includes("O&#39;Neil"));
  assert.ok(!welcomeMail("<b>$&</b>", "de").html.includes("<b>"));
});

test("other addresses go to the files", async () => {
  const res = await worker.fetch(new Request("https://site.test/api/x"), env(), { waitUntil: () => {} });
  assert.equal(await res.text(), "asset");
});
