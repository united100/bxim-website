import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Calendar, Headphones, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { MediaFrame } from "@/components/MediaFrame";
import { pageHead } from "@/lib/site";
import { PageShell, PageHero } from "@/components/PageShell";
import { getPublishedPosts } from "@/lib/posts";
import { format } from "date-fns";

export const Route = createFileRoute("/blog/")({
  head: () =>
    pageHead({
      title: "Insights — Customer Support & Cybersecurity | BXIM Consultancy",
      description: "Practical articles on e-commerce customer support, ISO 27001, AWS security, VAPT and DPDP compliance from the BXIM team.",
      path: "/blog",
    }),
  loader: async () => {
    try {
      return await getPublishedPosts();
    } catch {
      return [];
    }
  },
  component: Blog,
});

function Blog() {
  const posts = Route.useLoaderData() ?? [];
  const [featured, ...rest] = posts;

  return (
    <PageShell>
      <PageHero
        eyebrow="Insights"
        title="Insights on customer support and cybersecurity."
        subtitle="Practical guidance on running 24/7 support, passing ISO 27001 audits, securing AWS and meeting DPDP requirements."
      />

      <section className="container-site py-16">
        {posts.length === 0 ? (
          <div className="grid items-center gap-10 rounded-xl border border-border bg-mist p-8 md:grid-cols-2 md:p-12">
            <div>
              <BookOpen className="h-8 w-8 text-brand-deep" />
              <h2 className="mt-4 text-2xl font-bold">Articles are on the way.</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                We're writing practical guides on support operations and security compliance. Meanwhile, talk to us directly.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/pilot" className="btn-action">Start free pilot <ArrowRight className="h-4 w-4" /></Link>
                <Link to="/book-consultation" className="btn-outline">Book a consultation</Link>
              </div>
            </div>
            <MediaFrame src="/images/training.jpg" alt="BXIM team in a training session" />
          </div>
        ) : (
          <>
            {featured && (
              <Reveal>
                <Link to="/blog/$slug" params={{ slug: featured.slug }} className="lift group grid overflow-hidden rounded-xl border border-border bg-white md:grid-cols-2">
                  <img src="/images/security-ops.jpg" alt="" loading="eager" className="h-full min-h-[240px] w-full object-cover" />
                  <div className="flex flex-col justify-center p-8 md:p-10">
                    <Meta category={featured.category} date={featured.published_at} />
                    <h2 className="mt-4 text-2xl font-bold leading-snug group-hover:text-brand-deep md:text-3xl">{featured.title}</h2>
                    <p className="mt-3 leading-relaxed text-muted-foreground">{featured.excerpt}</p>
                    <span className="mt-6 inline-flex items-center gap-1 font-semibold text-brand-deep">
                      Read article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            )}
            {rest.length > 0 && (
              <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((post, i) => (
                  <Reveal key={post.id} delay={i * 0.05}>
                    <Link to="/blog/$slug" params={{ slug: post.slug }} className="lift group flex h-full flex-col rounded-lg border border-border bg-white p-6">
                      <Meta category={post.category} date={post.published_at} />
                      <h3 className="mt-4 text-xl font-bold leading-snug group-hover:text-brand-deep">{post.title}</h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
                      <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-deep">
                        Read more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </Link>
                  </Reveal>
                ))}
              </div>
            )}
          </>
        )}
      </section>

      <section className="container-site pb-20">
        <div className="grid gap-6 md:grid-cols-2">
          <Link to="/customer-support" className="lift group rounded-lg border border-border bg-white p-6">
            <Headphones className="h-7 w-7 text-brand-deep" />
            <p className="mt-3 text-lg font-bold text-navy">Need 24/7 support cover?</p>
            <p className="mt-1 text-sm text-muted-foreground">Email, chat and tickets handled on your help desk, live in 10 days.</p>
          </Link>
          <Link to="/services" className="lift group rounded-lg border border-border bg-white p-6">
            <ShieldCheck className="h-7 w-7 text-brand-deep" />
            <p className="mt-3 text-lg font-bold text-navy">Preparing for an audit?</p>
            <p className="mt-1 text-sm text-muted-foreground">ISO 27001, VAPT, AWS security reviews and DPDP readiness.</p>
          </Link>
        </div>
      </section>
    </PageShell>
  );
}

function Meta({ category, date }: { category?: string; date?: string | null }) {
  return (
    <div className="flex flex-wrap items-center gap-3 text-xs">
      {category && <span className="rounded-full bg-brand/10 px-2.5 py-1 font-semibold text-brand-deep">{category}</span>}
      {date && (
        <span className="inline-flex items-center gap-1 text-muted-foreground">
          <Calendar className="h-3.5 w-3.5" /> {format(new Date(date), "MMM d, yyyy")}
        </span>
      )}
    </div>
  );
}
