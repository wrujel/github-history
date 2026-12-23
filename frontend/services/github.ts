import { headers } from "../utils/constants";

/**
 * GitHub refused the request because this address used up its allowance:
 * 60 unauthenticated requests an hour. The message is shown to the visitor.
 */
export class RateLimitError extends Error {
  constructor(resetAt: number | null) {
    super(
      "GitHub's request limit is reached. Try again " +
        (resetAt ? `after ${clockTime(resetAt)}.` : "in a few minutes."),
    );
    this.name = "RateLimitError";
  }
}

/** Rounded up to the minute, so that trying at the time shown works. */
const clockTime = (at: number) =>
  new Date(Math.ceil(at / 60_000) * 60_000).toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });

/** The error to throw for a refused response, or null for any other one. */
const rateLimitOf = (response: Response) => {
  if (response.status !== 403 && response.status !== 429) return null;
  // The secondary limits say how long to wait; the hourly one says until when.
  const retryAfter = Number(response.headers.get("retry-after"));
  if (retryAfter) return new RateLimitError(Date.now() + retryAfter * 1000);
  if (response.headers.get("x-ratelimit-remaining") !== "0") return null;
  const reset = Number(response.headers.get("x-ratelimit-reset"));
  return new RateLimitError(reset ? reset * 1000 : null);
};

const FRESH_MS = 5 * 60_000;

const readSaved = <T>(url: string): T | undefined => {
  try {
    const saved = JSON.parse(sessionStorage.getItem(url) ?? "null");
    if (saved && Date.now() - saved.at < FRESH_MS) return saved.result;
  } catch {
    // Storage is blocked: ask GitHub every time
  }
};

const save = (url: string, result: unknown) => {
  try {
    sessionStorage.setItem(url, JSON.stringify({ at: Date.now(), result }));
  } catch {
    // Storage is blocked or full: ask GitHub again next time
  }
};

/**
 * Fetch from the GitHub API and keep what `pick` takes from the answer, so a
 * reload or a second look within five minutes spends none of the allowance.
 * @throws RateLimitError when GitHub refuses the request for its limit
 */
export async function fetchGithub<T>(
  url: string,
  pick: (data: any) => T,
): Promise<T> {
  const saved = readSaved<T>(url);
  if (saved !== undefined) return saved;

  const response = await fetch(url, headers);
  const rateLimit = rateLimitOf(response);
  if (rateLimit) throw rateLimit;

  const result = pick(await response.json());
  if (response.ok) save(url, result);
  return result;
}
