// Remembers where a visitor came from (UTM tags or referrer) so enquiries show their source.
const KEY = "bxim_source";

export function rememberSource() {
  if (typeof window === "undefined") return;
  try {
    const params = new URLSearchParams(window.location.search);
    const utm = ["utm_source", "utm_medium", "utm_campaign", "utm_content"]
      .map((k) => (params.get(k) ? `${k}=${params.get(k)}` : ""))
      .filter(Boolean)
      .join("&");
    if (utm) {
      sessionStorage.setItem(KEY, utm);
    } else if (!sessionStorage.getItem(KEY) && document.referrer && !document.referrer.includes(window.location.host)) {
      sessionStorage.setItem(KEY, `referrer=${document.referrer}`);
    }
  } catch {
    // Storage can be unavailable (private mode); source is optional.
  }
}

export function getSource(): string {
  if (typeof window === "undefined") return "";
  try {
    return (sessionStorage.getItem(KEY) ?? "direct").slice(0, 300);
  } catch {
    return "";
  }
}
