import { createFileRoute, Outlet } from "@tanstack/react-router";

// Layout route — blog list is at blog/index.tsx, posts at blog/$slug.tsx
export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Cybersecurity Blog — BXIM Consultancy" },
      { name: "description", content: "Practical guidance on ISO 27001, cloud security, web application security, and risk management." },
      { property: "og:title", content: "Cybersecurity Blog — BXIM Consultancy" },
      { property: "og:description", content: "Practical cybersecurity, ISO 27001, cloud, and risk management guidance." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => <Outlet />,
});
