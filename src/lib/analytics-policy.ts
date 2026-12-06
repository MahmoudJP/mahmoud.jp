const pages = new Set(["/", "/projects", "/uses", "/writing"]);
const searchEngines = new Set(["google.com", "bing.com", "duckduckgo.com", "search.yahoo.com"]);
const socialSites = new Set(["linkedin.com", "github.com", "facebook.com", "x.com", "t.co"]);

export function analyticsPage(path: unknown) {
  if (typeof path !== "string") return null;
  const normalized = path.replace(/\/$/, "") || "/";
  return pages.has(normalized) ? normalized : null;
}

export function analyticsReferrer(referrer: unknown, origin: string) {
  if (typeof referrer !== "string" || !referrer) return "Direct";
  try {
    const url = new URL(referrer);
    if (url.origin === origin) return "Internal";
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    if (searchEngines.has(host)) return "Search";
    if (socialSites.has(host)) return "Social";
  } catch {
    // Invalid or unsupported referrers stay in one bounded bucket.
  }
  return "Other";
}
