import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteLayout } from "@/components/SiteLayout";
import { PillLink } from "@/components/PillButton";
import { BLOG_POSTS, type BlogPost } from "@/lib/blog";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = BLOG_POSTS.find((p) => p.slug === params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ loaderData, params }) => {
    const post = loaderData?.post;
    return {
      meta: [
        { title: post?.metaTitle ?? "Article — Aluxim AI Labs" },
        { name: "description", content: post?.metaDescription ?? "" },
        { property: "og:title", content: post?.metaTitle ?? "" },
        { property: "og:description", content: post?.metaDescription ?? "" },
        { property: "og:url", content: `/blog/${params.slug}` },
        { property: "og:type", content: "article" },
      ],
      links: [{ rel: "canonical", href: `/blog/${params.slug}` }],
    };
  },
  component: BlogPostPage,
  notFoundComponent: () => (
    <SiteLayout>
      <div className="py-32 text-center">
        <h1 className="font-display text-5xl mb-8">Article not found</h1>
        <Link to="/blog" className="underline">Back to blog</Link>
      </div>
    </SiteLayout>
  ),
  errorComponent: ({ error, reset }) => (
    <SiteLayout>
      <div className="py-32 text-center">
        <h1 className="font-display text-5xl mb-4">Something went wrong</h1>
        <p className="text-muted-foreground mb-8">{error.message}</p>
        <button onClick={reset} className="underline">Try again</button>
      </div>
    </SiteLayout>
  ),
});

function BlogPostPage() {
  const { post } = Route.useLoaderData();
  return (
    <SiteLayout>
      <article className="pt-20 pb-16">
        <div className="max-w-3xl mx-auto px-6">
          <Link to="/blog" className="font-mono text-[10px] uppercase tracking-widest text-accent-teal mb-6 inline-block hover:underline">← Back to Blog</Link>
          <h1 className="font-display text-4xl md:text-6xl leading-[1.05] tracking-tight mb-10">{post.title}</h1>
          <div className="space-y-6">
            {post.body.map((block: BlogPost["body"][number], i: number) => {
              if (block.type === "h2") {
                return <h2 key={i} className="font-display text-2xl md:text-3xl mt-12 mb-2">{block.content as string}</h2>;
              }
              if (block.type === "p") {
                return <p key={i} className="text-muted-foreground leading-relaxed text-lg">{block.content as string}</p>;
              }
              if (block.type === "ul") {
                return (
                  <ul key={i} className="space-y-2 pl-2">
                    {(block.content as string[]).map((it, j) => (
                      <li key={j} className="flex gap-3 text-muted-foreground"><span className="text-accent-teal mt-1">→</span><span>{it}</span></li>
                    ))}
                  </ul>
                );
              }
              if (block.type === "ol") {
                return (
                  <ol key={i} className="space-y-2 list-decimal pl-6">
                    {(block.content as string[]).map((it, j) => (
                      <li key={j} className="text-muted-foreground pl-2">{it}</li>
                    ))}
                  </ol>
                );
              }
              if (block.type === "table") {
                const t = block.content as { headers: string[]; rows: string[][] };
                return (
                  <div key={i} className="overflow-x-auto my-4">
                    <table className="w-full text-sm border border-border rounded-lg">
                      <thead className="bg-secondary/50">
                        <tr>{t.headers.map((h) => (<th key={h} className="text-left p-3 font-mono text-[10px] uppercase tracking-widest">{h}</th>))}</tr>
                      </thead>
                      <tbody>
                        {t.rows.map((r, ri) => (
                          <tr key={ri} className="border-t border-border">
                            {r.map((c, ci) => (<td key={ci} className="p-3 text-muted-foreground">{c}</td>))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              }
              return null;
            })}
          </div>
          <div className="mt-16 pt-10 border-t border-border flex flex-col sm:flex-row gap-4">
            <PillLink to="/contact">Talk to our team</PillLink>
            <PillLink to="/blog" variant="secondary">More articles</PillLink>
          </div>
        </div>
      </article>
    </SiteLayout>
  );
}