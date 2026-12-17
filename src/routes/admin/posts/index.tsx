import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  PlusCircle,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  Calendar,
  Tag,
  RefreshCw,
} from "lucide-react";
import { getAllPosts, togglePublish, deletePost } from "@/lib/dynamodb";
import type { Post } from "@/lib/types";
import { format } from "date-fns";
import { useServerFn } from "@tanstack/react-start";

export const Route = createFileRoute("/admin/posts/")({
  head: () => ({ meta: [
    { title: "Posts — BXIM Admin" },
    { name: "description", content: "Manage BXIM Consultancy cybersecurity articles." },
    { property: "og:title", content: "Posts — BXIM Admin" },
    { property: "og:description", content: "Manage BXIM Consultancy cybersecurity articles." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: AdminPosts,
});

function AdminPosts() {
  const fetchAllPosts = useServerFn(getAllPosts);
  const setPublished = useServerFn(togglePublish);
  const removePost = useServerFn(deletePost);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [toggling, setToggling] = useState<string | null>(null);

  async function fetchPosts() {
    setLoading(true);
    const data = await fetchAllPosts();
    setPosts(data);
    setLoading(false);
  }

  useEffect(() => {
    fetchPosts();
  }, []);

  async function handleTogglePublish(post: Post) {
    setToggling(post.id);
    const newPublished = !post.published;
    const newPublishedAt =
      newPublished && !post.published_at ? new Date().toISOString() : post.published_at;

    await setPublished({
      data: { id: post.id, published: newPublished, published_at: newPublishedAt },
    });

    setPosts((prev) =>
      prev.map((p) =>
        p.id === post.id
          ? { ...p, published: newPublished, published_at: newPublishedAt }
          : p,
      ),
    );
    setToggling(null);
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this post? This cannot be undone.")) return;
    setDeleting(id);
    await removePost({ data: id });
    setPosts((prev) => prev.filter((p) => p.id !== id));
    setDeleting(null);
  }

  return (
    <div className="p-6 max-w-6xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Posts
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {posts.length} total · {posts.filter((p) => p.published).length}{" "}
            published
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={fetchPosts}
            className="p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-secondary/40 transition-colors"
            title="Refresh"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          </button>
          <Link
            to="/admin/posts/new"
            className="flex items-center gap-2 px-4 py-2 bg-gradient-cyan text-accent-foreground font-medium text-sm rounded-lg hover:shadow-glow transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            New Post
          </Link>
        </div>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex items-center justify-center py-24">
          <div className="w-6 h-6 border-2 border-accent/20 border-t-accent rounded-full animate-spin" />
        </div>
      ) : posts.length === 0 ? (
        <div className="glass rounded-2xl p-12 text-center">
          <p className="text-muted-foreground mb-4">No posts yet.</p>
          <Link
            to="/admin/posts/new"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-cyan text-accent-foreground font-medium text-sm rounded-xl"
          >
            <PlusCircle className="w-4 h-4" />
            Create your first post
          </Link>
        </div>
      ) : (
        <div className="glass rounded-2xl overflow-hidden border border-border/40">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/40 bg-secondary/20">
                <th className="text-left px-5 py-3.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Title
                </th>
                <th className="text-left px-4 py-3.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground hidden md:table-cell">
                  Category
                </th>
                <th className="text-left px-4 py-3.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground hidden lg:table-cell">
                  Date
                </th>
                <th className="text-left px-4 py-3.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Status
                </th>
                <th className="text-right px-5 py-3.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/30">
              {posts.map((post) => (
                <tr
                  key={post.id}
                  className="hover:bg-secondary/10 transition-colors"
                >
                  <td className="px-5 py-4">
                    <p className="font-medium text-foreground line-clamp-1">
                      {post.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      /{post.slug}
                    </p>
                  </td>
                  <td className="px-4 py-4 hidden md:table-cell">
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                      <Tag className="w-3 h-3" />
                      {post.category}
                    </span>
                  </td>
                  <td className="px-4 py-4 hidden lg:table-cell text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {post.published_at
                        ? format(new Date(post.published_at), "MMM d, yyyy")
                        : "—"}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <button
                      onClick={() => handleTogglePublish(post)}
                      disabled={toggling === post.id}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                        post.published
                          ? "bg-green-500/10 text-green-400 border border-green-500/20 hover:bg-green-500/20"
                          : "bg-secondary/40 text-muted-foreground border border-border/40 hover:bg-secondary/60"
                      } disabled:opacity-50`}
                    >
                      {toggling === post.id ? (
                        <span className="w-3 h-3 border border-current/30 border-t-current rounded-full animate-spin" />
                      ) : post.published ? (
                        <Eye className="w-3 h-3" />
                      ) : (
                        <EyeOff className="w-3 h-3" />
                      )}
                      {post.published ? "Published" : "Draft"}
                    </button>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        to="/admin/posts/$id"
                        params={{ id: post.id }}
                        className="p-1.5 text-muted-foreground hover:text-accent hover:bg-accent/10 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        onClick={() => handleDelete(post.id)}
                        disabled={deleting === post.id}
                        className="p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors disabled:opacity-50"
                        title="Delete"
                      >
                        {deleting === post.id ? (
                          <span className="w-3.5 h-3.5 border border-current/30 border-t-current rounded-full animate-spin block" />
                        ) : (
                          <Trash2 className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
