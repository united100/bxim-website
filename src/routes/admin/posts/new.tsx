import { createFileRoute } from "@tanstack/react-router";
import { PostEditor } from "@/components/admin/PostEditor";

export const Route = createFileRoute("/admin/posts/new")({
  head: () => ({ meta: [
    { title: "New Post — BXIM Admin" },
    { name: "description", content: "Create a new BXIM Consultancy cybersecurity article." },
    { property: "og:title", content: "New Post — BXIM Admin" },
    { property: "og:description", content: "Create a new BXIM Consultancy cybersecurity article." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: () => <PostEditor />,
});
