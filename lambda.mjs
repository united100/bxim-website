// Lambda entry point — adapts API Gateway v2 payload format 2.0 to the
// WinterCG fetch interface exported by the TanStack Start server build.
import app from "./server.js";

export const handler = async (event) => {
  const method  = event.requestContext?.http?.method || "GET";
  const rawPath  = event.rawPath || "/";
  const qs       = event.rawQueryString ? "?" + event.rawQueryString : "";
  const host     = event.headers?.["x-forwarded-host"] || event.headers?.host || "localhost";
  const proto    = event.headers?.["x-forwarded-proto"] || "https";
  const url      = `${proto}://${host}${rawPath}${qs}`;

  const headers  = new Headers(event.headers || {});
  headers.set("host", host);
  // CloudFront strips Sec-Fetch-Site/Origin/Referer before forwarding to the origin.
  // TanStack Start CSRF checks Sec-Fetch-Site first — set it to same-origin since every
  // request arriving here has already been routed through our own CloudFront distribution.
  headers.set("sec-fetch-site", "same-origin");
  const hasBody  = event.body && method !== "GET" && method !== "HEAD";
  const body     = hasBody
    ? (event.isBase64Encoded ? Buffer.from(event.body, "base64") : event.body)
    : undefined;

  try {
    const response = await app.fetch(new Request(url, { method, headers, body }), process.env, {
      waitUntil: () => {},
      passThroughOnException: () => {},
    });

    // Hop-by-hop headers must not be forwarded — API Gateway v2 rejects
    // Transfer-Encoding:chunked and Content-Length is wrong after buffering.
    const HOP_BY_HOP = new Set([
      "transfer-encoding", "connection", "keep-alive", "te",
      "trailers", "upgrade", "proxy-authenticate", "proxy-authorization",
      "content-length",
    ]);
    const respHeaders = {};
    response.headers.forEach((v, k) => {
      if (!HOP_BY_HOP.has(k.toLowerCase())) respHeaders[k] = v;
    });

    const ct     = respHeaders["content-type"] || "";
    const isText = /text|json|xml|html|javascript|css|svg|x-tss-framed|x-ndjson/.test(ct);
    const respBody = isText
      ? await response.text()
      : Buffer.from(await response.arrayBuffer()).toString("base64");

    return { statusCode: response.status, headers: respHeaders, body: respBody, isBase64Encoded: !isText };
  } catch (err) {
    console.error("Lambda handler error:", err);
    return { statusCode: 500, headers: { "content-type": "text/html" }, body: "<h1>500 Internal Server Error</h1>", isBase64Encoded: false };
  }
};
