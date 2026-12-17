import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Calendar, Tag, Clock } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { getPostBySlug } from "@/lib/posts";
import { format } from "date-fns";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export const Route = createFileRoute("/blog/$slug")({
  loader: async ({ params }) => {
    const post = await getPostBySlug({ data: params.slug });
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData }) => ({
    links: loaderData ? [{ rel: "canonical", href: `https://www.bxim.in/blog/${loaderData.slug}` }] : [],
    scripts: loaderData
      ? [{
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: loaderData.title,
            description: loaderData.excerpt,
            datePublished: loaderData.published_at,
            dateModified: loaderData.updated_at,
            author: { "@type": "Organization", name: "BXIM Consultancy" },
            publisher: { "@id": "https://www.bxim.in/#organization" },
            mainEntityOfPage: `https://www.bxim.in/blog/${loaderData.slug}`,
          }),
        }]
      : [],
    meta: loaderData
      ? [
          { title: `${loaderData.title} — BXIM Consultancy Blog` },
          { name: "description", content: loaderData.excerpt },
          { property: "og:title", content: loaderData.title },
          { property: "og:description", content: loaderData.excerpt },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <PageShell>
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <p className="text-6xl font-bold text-foreground mb-4">404</p>
          <p className="text-muted-foreground mb-6">This post doesn't exist or has been removed.</p>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-cyan text-accent-foreground font-semibold rounded-xl"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
        </div>
      </div>
    </PageShell>
  ),
  component: BlogPost,
});

function estimateReadTime(content: string) {
  const words = content.split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

function BlogPost() {
  const post = Route.useLoaderData();

  return (
    <PageShell>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border/40">
        <div className="absolute inset-0 grid-bg opacity-20" />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="relative max-w-4xl mx-auto px-6 py-20 md:py-28">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-accent transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>

          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-medium">
              <Tag className="w-3 h-3" />
              {post.category}
            </span>
            {post.published_at && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {format(new Date(post.published_at), "MMMM d, yyyy")}
              </span>
            )}
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {estimateReadTime(post.content)} min read
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-display font-bold text-silver-gradient leading-[1.1] max-w-3xl">
            {post.title}
          </h1>
          <p className="mt-5 text-lg text-muted-foreground max-w-2xl leading-relaxed">
            {post.excerpt}
          </p>
        </div>
      </section>

      {/* Content */}
      <article className="max-w-4xl mx-auto px-6 py-16">
        <div className="prose-blog">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {post.content}
          </ReactMarkdown>
        </div>

        {/* Footer CTA */}
        <div className="mt-16 pt-10 border-t border-border/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> All articles
          </Link>
          <Link
            to="/book-consultation"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-cyan text-accent-foreground font-semibold rounded-xl hover:shadow-glow transition-all text-sm"
          >
            Discuss your security needs →
          </Link>
        </div>
      </article>
    </PageShell>
  );
}
