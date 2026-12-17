import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [
      { title: "Admin Dashboard — BXIM Consultancy" },
      { name: "description", content: "BXIM Consultancy administration dashboard." },
      { property: "og:title", content: "Admin Dashboard — BXIM Consultancy" },
      { property: "og:description", content: "BXIM Consultancy administration dashboard." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  loader: () => {
    throw redirect({ to: "/admin/posts" });
  },
  component: () => null,
});
