import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAllPosts } from "@/lib/blog";

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen bg-white">
      <section className="max-w-5xl mx-auto px-6 py-24">
        <div className="mb-24">
          <div className="w-16 h-[2px] bg-[#5B5AE6] mb-6" />

          <p className="text-[#5B5AE6] text-sm font-medium uppercase tracking-widest">
            Engineering Journal
          </p>

          <h1 className="mt-4 text-6xl md:text-8xl font-bold tracking-tight leading-none">
            Notes from
            <br />
            building,
            <br />
            breaking,
            <br />
            and learning.
          </h1>

          <p className="mt-10 text-xl text-neutral-600 max-w-2xl leading-relaxed">
            A collection of project logs, engineering notes,
            development lessons, competitive programming
            insights, and things I&apos;m currently exploring.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-[9px] top-0 bottom-0 w-[2px] bg-neutral-200" />

          <div className="space-y-16">
            {posts.map((post, index) => (
              <article
                key={post.slug}
                className="relative pl-12 group"
              >
                <div className="absolute left-0 top-2 w-5 h-5 rounded-full border-4 border-white bg-[#5B5AE6]" />

                <p className="text-sm text-neutral-500 mb-3">
                  {post.date}
                </p>

                <Link href={`/blog/${post.slug}`}>
                  <h2 className="text-3xl md:text-4xl font-bold group-hover:text-[#5B5AE6] transition-colors">
                    {post.title}
                  </h2>
                </Link>

                <p className="mt-4 text-lg text-neutral-600 max-w-2xl leading-relaxed">
                  {post.description}
                </p>

                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-2 mt-6 font-medium text-[#5B5AE6]"
                >
                  Read Entry
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                {index !== posts.length - 1 && (
                  <div className="mt-12 border-b border-neutral-100" />
                )}
              </article>
            ))}
          </div>
        </div>

        <div className="mt-32 border-t pt-12">
          <p className="text-neutral-500 max-w-xl">
            Most entries are written while building projects,
            learning new technologies, or documenting lessons
            that I don&apos;t want Future Harsh to forget.
          </p>
        </div>
      </section>
    </main>
  );
}