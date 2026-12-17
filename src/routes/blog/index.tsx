import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Tag } from "lucide-react";
import { PageShell, PageHero } from "@/components/PageShell";
import { getPublishedPosts } from "@/lib/posts";
import { format } from "date-fns";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://www.bxim.in/blog" }],
    meta: [
      { property: "og:url", content: "https://www.bxim.in/blog" },
      { property: "og:image", content: "https://www.bxim.in/brand/og-default.png" },
      { title: "Cybersecurity Blog — BXIM Consultancy" },
      {
        name: "description",
        content:
          "Insights on ISO 27001 audit, AWS security, web application security, infrastructure security, compliance, and risk management.",
      },
      { property: "og:title", content: "Cybersecurity Blog — BXIM" },
      {
        property: "og:description",
        content:
          "Practical insights on cybersecurity, ISO audits, and cloud security.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: () => getPublishedPosts(),
  component: Blog,
});

function Blog() {
  const posts = Route.useLoaderData();

  return (
    <PageShell>
      <PageHero
        eyebrow="Insights"
        title="Insights on customer support and cybersecurity."
        subtitle="Practical articles on ISO audits, cloud security, web application security, and compliance."
      />

      <section className="max-w-7xl mx-auto px-6 py-16">
        {posts.length === 0 ? (
          <div className="text-center py-24 glass rounded-2xl">
            <div className="text-4xl mb-4">📝</div>
            <h3 className="text-xl font-display font-semibold text-foreground mb-2">
              No posts yet
            </h3>
            <p className="text-muted-foreground">
              Check back soon — articles are coming.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post, i) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <Link
                  to="/blog/$slug"
                  params={{ slug: post.slug }}
                  className="group block glass rounded-2xl p-6 h-full hover:border-accent/40 hover:shadow-glow transition-all"
                >
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-4">
                    <span className="inline-flex items-center gap-1 text-accent">
                      <Tag className="w-3 h-3" />
                      {post.category}
                    </span>
                    {post.published_at && (
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {format(new Date(post.published_at), "MMM d, yyyy")}
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-display font-semibold mb-3 group-hover:text-accent transition-colors leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                    {post.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-1 text-sm text-accent font-medium">
                    Read more <ArrowRight className="w-3 h-3" />
                  </span>
                </Link>
              </motion.article>
            ))}
          </div>
        )}

        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-5">
            Want practical security guidance for your business?
          </p>
          <Link
            to="/book-consultation"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-cyan text-accent-foreground font-semibold rounded-xl hover:shadow-glow transition-all"
          >
            Book a Consultation <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
