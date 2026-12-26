const MAX_REDIRECTS = 8;
const REQUEST_TIMEOUT_MS = 8000;

function isGoogleHost(hostname) {
  const host = hostname.toLowerCase();
  const normalized = host.replace(/^(?:www|maps)\./, "");
  return normalized === "google.com" || /^google\.(?:co\.[a-z]{2}|[a-z]{2,3})$/.test(normalized);
}

function isAllowedHost(url) {
  const host = url.hostname.toLowerCase();
  if (host === "maps.app.goo.gl") return true;
  if (host === "goo.gl") return /^\/maps(?:\/|$)/i.test(url.pathname);
  return isGoogleHost(host);
}

function isDirectionsUrl(url) {
  return isGoogleHost(url.hostname) && /\/maps\/dir(?:\/|$)/i.test(url.pathname);
}

module.exports = async function resolveGoogleMapsLink(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Gunakan metode POST." });
  }

  const rawUrl = typeof req.body?.url === "string" ? req.body.url.trim() : "";
  if (!rawUrl || rawUrl.length > 2048) {
    return res.status(400).json({ error: "Link Google Maps tidak valid." });
  }

  let currentUrl;
  try {
    currentUrl = new URL(rawUrl);
  } catch (_) {
    return res.status(400).json({ error: "Link harus berupa URL HTTPS lengkap." });
  }
  if (currentUrl.protocol !== "https:" || !isAllowedHost(currentUrl)) {
    return res.status(400).json({ error: "Link harus berasal dari Google Maps." });
  }
  if (isDirectionsUrl(currentUrl)) {
    return res.status(200).json({ url: currentUrl.toString() });
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    for (let hop = 0; hop < MAX_REDIRECTS; hop += 1) {
      const response = await fetch(currentUrl, {
        method: "GET",
        redirect: "manual",
        headers: { "User-Agent": "StravaKalcer/1.0 route-link resolver" },
        signal: controller.signal
      });

      if (response.status >= 300 && response.status < 400) {
        const location = response.headers.get("location");
        if (!location) break;
        const nextUrl = new URL(location, currentUrl);
        if (nextUrl.protocol !== "https:" || !isAllowedHost(nextUrl)) {
          return res.status(400).json({ error: "Link mengarah ke domain yang tidak didukung." });
        }
        currentUrl = nextUrl;
        if (isDirectionsUrl(currentUrl)) {
          return res.status(200).json({ url: currentUrl.toString() });
        }
        continue;
      }

      if (isDirectionsUrl(currentUrl)) {
        return res.status(200).json({ url: currentUrl.toString() });
      }
      break;
    }
    return res.status(422).json({ error: "Link pendek tidak memuat rute yang dapat dibaca. Salin ulang link dari menu Bagikan Rute." });
  } catch (error) {
    const message = error?.name === "AbortError"
      ? "Link Maps terlalu lama direspons. Coba lagi."
      : "Link Google Maps tidak dapat dibuka.";
    return res.status(502).json({ error: message });
  } finally {
    clearTimeout(timeout);
  }
};
