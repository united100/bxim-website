// Single source of truth for company facts used across pages, metadata and structured data.
export const SITE_URL = "https://www.bxim.in";

export const COMPANY = {
  name: "BXIM Consultancy",
  legalName: "BXIM Consultancy Private Limited",
  usLegalName: "BXIM Consultancy LLC",
  cin: "U72900DL2023PTC409614",
  gstin: "07AALCB3545M1ZB",
  phone: "+91 85880 80901",
  phoneHref: "tel:+918588080901",
  whatsapp: "https://wa.me/918588080901",
  email: "info@bxim.in",
  salesEmail: "sales@bxim.in",
  founder: "Manas Gupta",
  founderTitle: "Founder & CEO",
  founderCredentials: ["OSCP", "AWS Certified Security – Specialty"],
  credentials: ["ISO/IEC 27001 Certified", "DPDP Compliant", "DPIIT Recognised", "MSME Registered"],
} as const;

export const OFFICES = [
  {
    key: "registered",
    label: "Registered office",
    country: "India",
    lines: ["JP Gupta, 74, Krishna Nagar,", "Anarkali Colony South,", "New Delhi, Delhi 110051"],
    locality: "New Delhi",
    region: "Delhi",
    postalCode: "110051",
    countryCode: "IN",
    street: "JP Gupta, 74, Krishna Nagar, Anarkali Colony South",
  },
  {
    key: "operations",
    label: "Operations",
    country: "India",
    lines: ["601, Tower 3, Golden I,", "Greater Noida West,", "Uttar Pradesh 201318"],
    locality: "Greater Noida West",
    region: "Uttar Pradesh",
    postalCode: "201318",
    countryCode: "IN",
    street: "601, Tower 3, Golden I",
  },
  {
    key: "us",
    label: "United States",
    country: "USA",
    lines: ["BXIM Consultancy LLC,", "701 Tillery Street Unit 12-1943,", "Austin, Texas 78702"],
    locality: "Austin",
    region: "TX",
    postalCode: "78702",
    countryCode: "US",
    street: "701 Tillery Street Unit 12-1943",
  },
] as const;

export const SUPPORT = {
  headline: "Scalable 24/7 customer support, deployed within 10 days",
  pricePerAgent: 1400,
  pilotDays: 14,
};

/** Build standard per-page head metadata with canonical + social tags. */
export function pageHead(opts: { title: string; description: string; path: string; image?: string }) {
  const url = `${SITE_URL}${opts.path === "/" ? "" : opts.path}`;
  const image = opts.image ?? `${SITE_URL}/brand/og-default.png`;
  return {
    meta: [
      { title: opts.title },
      { name: "description", content: opts.description },
      { property: "og:title", content: opts.title },
      { property: "og:description", content: opts.description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { name: "twitter:title", content: opts.title },
      { name: "twitter:description", content: opts.description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
