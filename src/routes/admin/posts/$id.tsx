import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PostEditor } from "@/components/admin/PostEditor";
import { getPostById } from "@/lib/dynamodb";
import type { Post } from "@/lib/types";
import { useServerFn } from "@tanstack/react-start";

export const Route = createFileRoute("/admin/posts/$id")({
  head: () => ({ meta: [
    { title: "Edit Post — BXIM Admin" },
    { name: "description", content: "Edit a BXIM Consultancy cybersecurity article." },
    { property: "og:title", content: "Edit Post — BXIM Admin" },
    { property: "og:description", content: "Edit a BXIM Consultancy cybersecurity article." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: EditPost,
});

function EditPost() {
  const fetchPost = useServerFn(getPostById);
  const { id } = Route.useParams();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    fetchPost({ data: id }).then((data) => {
      if (!data) setNotFound(true);
      else setPost(data);
      setLoading(false);
    });
  }, [fetchPost, id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="w-6 h-6 border-2 border-accent/20 border-t-accent rounded-full animate-spin" />
      </div>
    );
  }

  if (notFound || !post) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-muted-foreground">Post not found.</p>
      </div>
    );
  }

  return <PostEditor post={post} />;
}
