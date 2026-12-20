import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on research and engineering, plus personal essays.",
  alternates: { canonical: "/blog" },
  // Without this the page inherits the root openGraph block, so shares would
  // show the site title instead of the page title.
  openGraph: {
    title: "Blog",
    description: "Notes on research and engineering, plus personal essays.",
    url: "/blog",
  },
};

// ponytail: posts are hidden behind a static placeholder; bring back
// <PostList posts={getPosts()} /> when the first real post is ready.
export default function BlogPage() {
  return (
    <>
      <PageHeader title="blog" />

      <section className="border-line bg-surface rounded-lg border px-6 py-12 text-center sm:px-10">
        <p className="text-accent font-mono text-xs tracking-widest uppercase">
          coming soon
        </p>
        <h2 className="mt-4 font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
          The ink is still drying.
        </h2>
        <p className="text-ink-muted mx-auto mt-4 max-w-md text-base leading-relaxed">
          Notes on watermarking LLMs, breaking and securing AI agents, and what
          it takes to ship trustworthy models are on their way.
        </p>
        <p className="text-ink-muted mx-auto mt-3 max-w-md text-base leading-relaxed">
          Alongside them, something more personal: essays and reflections from
          life outside the lab.
        </p>
        <p className="text-ink-faint mt-8 text-sm">
          Until then, the{" "}
          <Link
            href="/publications"
            className="text-accent underline decoration-1 underline-offset-2"
          >
            papers
          </Link>{" "}
          tell the longer story.
        </p>
      </section>
    </>
  );
}
