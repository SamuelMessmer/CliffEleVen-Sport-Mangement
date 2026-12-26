/**
 * Cloudflare Turnstile, the spam check of the contact form. The script is only
 * loaded once somebody starts to use the form, and the widget stays invisible
 * unless Cloudflare wants an interaction.
 */
type Turnstile = {
  render(container: HTMLElement, options: Record<string, unknown>): string;
  remove(id: string): void;
};

const SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
// Without a key of our own: Cloudflare's public test key, which always passes.
// A live worker rejects its tokens, so a forgotten key fails visibly.
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "1x00000000000000000000BB";

let loading: Promise<Turnstile> | null = null;

export function loadTurnstile(): Promise<Turnstile> {
  loading ??= new Promise<Turnstile>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SRC;
    script.onload = () => resolve((window as unknown as { turnstile: Turnstile }).turnstile);
    script.onerror = () => {
      loading = null; // The next attempt may try again.
      script.remove();
      reject(new Error("Turnstile could not be loaded"));
    };
    document.head.append(script);
  });
  return loading;
}

/** Runs the check inside `container` and returns a token for one request. */
export async function getToken(container: HTMLElement, language: string): Promise<string> {
  const turnstile = await loadTurnstile();
  let id = "";
  try {
    return await new Promise<string>((resolve, reject) => {
      const fail = () => reject(new Error("Turnstile failed"));
      id = turnstile.render(container, {
        sitekey: SITE_KEY,
        appearance: "interaction-only",
        size: "flexible",
        theme: document.documentElement.dataset.theme === "light" ? "light" : "dark",
        language,
        callback: resolve,
        "error-callback": fail,
        "timeout-callback": fail,
        "unsupported-callback": fail,
      });
    });
  } finally {
    if (id) turnstile.remove(id);
  }
}
