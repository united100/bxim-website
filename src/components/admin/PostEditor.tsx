import { useState, useCallback } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Save, Eye, Edit3, ArrowLeft, Globe, FileText } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { createPost, updatePost } from "@/lib/dynamodb";
import { CATEGORIES } from "@/lib/types";
import type { Post, PostInput } from "@/lib/types";
import { useServerFn } from "@tanstack/react-start";

type Props = {
  post?: Post;
};

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

export function PostEditor({ post }: Props) {
  const createPostAction = useServerFn(createPost);
  const updatePostAction = useServerFn(updatePost);
  const navigate = useNavigate();
  const isEdit = !!post;

  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [slugManual, setSlugManual] = useState(!!post);
  const [excerpt, setExcerpt] = useState(post?.excerpt ?? "");
  const [content, setContent] = useState(post?.content ?? "");
  const [category, setCategory] = useState(post?.category ?? CATEGORIES[0]);
  const [published, setPublished] = useState(post?.published ?? false);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [view, setView] = useState<"edit" | "split" | "preview">("split");

  const handleTitleChange = useCallback(
    (value: string) => {
      setTitle(value);
      if (!slugManual) setSlug(slugify(value));
    },
    [slugManual],
  );

  async function save(asDraft = false) {
    if (!title.trim() || !slug.trim() || !content.trim()) {
      setError("Title, slug, and content are required.");
      return;
    }

    setSaving(true);
    setError(null);

    const shouldPublish = asDraft ? false : published;

    const payload: PostInput = {
      title: title.trim(),
      slug: slug.trim(),
      excerpt: excerpt.trim(),
      content: content.trim(),
      category,
      published: shouldPublish,
      published_at:
        shouldPublish && !post?.published_at
          ? new Date().toISOString()
          : (post?.published_at ?? null),
    };

    try {
      if (isEdit) {
        await updatePostAction({ data: { id: post.id, ...payload } });
      } else {
        await createPostAction({ data: payload });
      }
      navigate({ to: "/admin/posts" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed.");
      setSaving(false);
    }
  }

  return (
    <div className="flex flex-col h-screen">
      {/* Top bar */}
      <div className="flex items-center gap-3 px-5 py-3 border-b border-border/50 bg-card/10 shrink-0">
        <button
          onClick={() => navigate({ to: "/admin/posts" })}
          className="p-1.5 text-muted-foreground hover:text-foreground rounded-lg hover:bg-secondary/40 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <span className="text-sm font-medium text-foreground">
          {isEdit ? "Edit Post" : "New Post"}
        </span>

        <div className="ml-auto flex items-center gap-2">
          {/* View toggle */}
          <div className="flex items-center gap-0.5 glass rounded-lg p-0.5 border border-border/40">
            {(["edit", "split", "preview"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  view === v
                    ? "bg-accent/15 text-accent"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {v === "edit" ? (
                  <Edit3 className="w-3 h-3" />
                ) : v === "split" ? (
                  <FileText className="w-3 h-3" />
                ) : (
                  <Eye className="w-3 h-3" />
                )}
                <span className="hidden sm:inline capitalize">{v}</span>
              </button>
            ))}
          </div>

          {/* Publish toggle */}
          <label className="flex items-center gap-2 cursor-pointer px-3 py-1.5 glass rounded-lg border border-border/40">
            <span className="text-xs text-muted-foreground">Published</span>
            <button
              type="button"
              role="switch"
              aria-checked={published}
              onClick={() => setPublished(!published)}
              className={`relative w-9 h-5 rounded-full transition-colors ${
                published ? "bg-accent" : "bg-secondary"
              }`}
            >
              <span
                className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                  published ? "translate-x-4" : "translate-x-0.5"
                }`}
              />
            </button>
          </label>

          <button
            onClick={() => save(true)}
            disabled={saving}
            className="px-3 py-1.5 text-xs font-medium text-muted-foreground border border-border/50 rounded-lg hover:bg-secondary/40 transition-colors disabled:opacity-50"
          >
            Save Draft
          </button>
          <button
            onClick={() => save(false)}
            disabled={saving}
            className="flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold bg-gradient-cyan text-accent-foreground rounded-lg hover:shadow-glow transition-all disabled:opacity-50"
          >
            {saving ? (
              <span className="w-3 h-3 border border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin" />
            ) : (
              <Save className="w-3 h-3" />
            )}
            {published ? "Publish" : "Save"}
          </button>
        </div>
      </div>

      {/* Meta fields */}
      <div className="px-5 py-4 border-b border-border/30 bg-card/5 shrink-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="lg:col-span-2">
          <label className="block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-1">
            Title
          </label>
          <input
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="Post title…"
            className="w-full bg-secondary/30 border border-border/50 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-accent/50 transition-colors"
          />
        </div>

        <div>
          <label className="block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-1">
            Slug
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-muted-foreground/50">
              /blog/
            </span>
            <input
              value={slug}
              onChange={(e) => {
                setSlug(e.target.value);
                setSlugManual(true);
              }}
              placeholder="my-post-slug"
              className="w-full bg-secondary/30 border border-border/50 rounded-lg pl-12 pr-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-accent/50 transition-colors font-mono"
            />
          </div>
        </div>

        <div>
          <label className="block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-1">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-secondary/30 border border-border/50 rounded-lg px-3 py-2 text-sm text-foreground focus:outline-none focus:border-accent/50 transition-colors"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2 lg:col-span-4">
          <label className="block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-1">
            Excerpt
          </label>
          <input
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="Short description shown in blog list and SEO…"
            className="w-full bg-secondary/30 border border-border/50 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-accent/50 transition-colors"
          />
        </div>
      </div>

      {error && (
        <div className="px-5 py-2.5 bg-destructive/10 border-b border-destructive/20 text-xs text-destructive">
          {error}
        </div>
      )}

      {/* Editor / Preview */}
      <div className="flex-1 flex overflow-hidden min-h-0">
        {/* Editor pane */}
        {(view === "edit" || view === "split") && (
          <div
            className={`flex flex-col ${view === "split" ? "w-1/2 border-r border-border/30" : "w-full"}`}
          >
            <div className="px-4 py-2 border-b border-border/20 flex items-center gap-1.5 shrink-0">
              <Edit3 className="w-3 h-3 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Markdown</span>
            </div>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write your post in Markdown…

# Heading 1
## Heading 2

**Bold text** and _italic text_.

- List item one
- List item two

```code block```

> Blockquote"
              className="flex-1 bg-transparent resize-none px-5 py-4 text-sm font-mono text-foreground/90 placeholder:text-muted-foreground/30 focus:outline-none leading-relaxed"
              spellCheck={false}
            />
          </div>
        )}

        {/* Preview pane */}
        {(view === "preview" || view === "split") && (
          <div
            className={`flex flex-col overflow-auto ${view === "split" ? "w-1/2" : "w-full"}`}
          >
            <div className="px-4 py-2 border-b border-border/20 flex items-center gap-1.5 shrink-0">
              <Eye className="w-3 h-3 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Preview</span>
              {published && (
                <span className="ml-auto flex items-center gap-1 text-[10px] text-green-400">
                  <Globe className="w-2.5 h-2.5" />
                  Will be public
                </span>
              )}
            </div>
            <div className="flex-1 px-6 py-5 overflow-auto">
              {content ? (
                <div className="prose-blog">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {content}
                  </ReactMarkdown>
                </div>
              ) : (
                <p className="text-muted-foreground/40 text-sm italic">
                  Start writing to see preview…
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
