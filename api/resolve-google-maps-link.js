const MAX_REDIRECTS = 8;
const REQUEST_TIMEOUT_MS = 10000;
const MAX_HTML_BYTES = 2_000_000;

function isGoogleHost(hostname) {
  const host = hostname.toLowerCase();
  const normalized = host.replace(/^(?:www|maps)\\./, "");
  return normalized === "google.com" || /^google\\.(?:co\\.[a-z]{2}|[a-z]{2,3})$/.test(normalized);
}

function isAllowedHost(url) {
  const host = url.hostname.toLowerCase();
  if (host === "maps.app.goo.gl") return true;
  if (host === "goo.gl") return /^\\/maps(?:\\/|$)/i.test(url.pathname);
  return isGoogleHost(host);
}

function isDirectionsUrl(url) {
  if (!isGoogleHost(url.hostname)) return false;
  if (/\\/maps\\/dir(?:\\/|$)/i.test(url.pathname)) return true;
  const origin = url.searchParams.get("origin") || url.searchParams.get("saddr");
  const destination = url.searchParams.get("destination") || url.searchParams.get("daddr");
  return Boolean(origin && destination);
}

function decodeHtml(value) {
  return String(value || "")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">");
}

function extractDirectionsUrl(html, baseUrl) {
  const candidates = [];
  const patterns = [
    /<link\\b[^>]*rel=["']canonical["'][^>]*href=["']([^"']+)["']/gi,
    /<meta\\b[^>]*property=["']og:url["'][^>]*content=["']([^"']+)["']/gi,
    /<meta\\b[^>]*content=["']([^"']+)["'][^>]*property=["']og:url["']/gi,
    /https?:\\/\\/(?:www\\.|maps\\.)?google\\.[^"'\\s<>\\\\]+/gi,
    /https?:\\/\\/maps\\.app\\.goo\\.gl\\/[^"'\\s<>\\\\]+/gi
  ];
  for (const pattern of patterns) {
    let match;
    while ((match = pattern.exec(html)) !== null) candidates.push(match[1] || match[0]);
  }
  for (const candidate of candidates) {
    try {
      const url = new URL(decodeHtml(candidate).replace(/\\\\u003d/gi, "=").replace(/\\\\u0026/gi, "&"), baseUrl);
      if (url.protocol === "https:" && isAllowedHost(url) && isDirectionsUrl(url)) return url.toString();
    } catch (_) {}
  }
  return null;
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
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; StravaKalcer/1.0; route resolver)",
          "Accept": "text/html,application/xhtml+xml,application/json;q=0.9,*/*;q=0.8"
        },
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

      const contentType = response.headers.get("content-type") || "";
      if (response.ok && /html|text\\/plain|json/i.test(contentType)) {
        const declaredLength = Number(response.headers.get("content-length") || 0);
        if (declaredLength > MAX_HTML_BYTES) break;
        const html = (await response.text()).slice(0, MAX_HTML_BYTES);
        const extracted = extractDirectionsUrl(html, currentUrl);
        if (extracted) return res.status(200).json({ url: extracted });
      }
      break;
    }
    return res.status(422).json({
      error: "Google Maps tidak memberikan detail rute pada link ini. Pastikan yang dibagikan adalah rute dengan titik awal dan tujuan, bukan pin lokasi. Jika masih gagal, kirim link share tersebut untuk pemeriksaan format."
    });
  } catch (error) {
    const message = error?.name === "AbortError"
      ? "Link Maps terlalu lama direspons. Coba lagi."
      : "Link Google Maps tidak dapat dibuka.";
    return res.status(502).json({ error: message });
  } finally {
    clearTimeout(timeout);
  }
};
