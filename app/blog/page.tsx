import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAllPosts } from "@/lib/blog";

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen bg-transparent">
      <section className="max-w-5xl mx-auto px-6 py-24">
        <div className="mb-24">
          <div className="w-16 h-[2px] bg-[#8B5CF6] mb-6" />

          <p className="text-[#A78BFA] text-sm font-medium uppercase tracking-widest">
            Engineering Journal
          </p>

          <h1 className="mt-4 text-6xl md:text-8xl font-bold tracking-tight leading-none text-[#F5F3FF]">
            Notes from
            <br />
            building,
            <br />
            breaking,
            <br />
            and learning.
          </h1>

          <p className="mt-10 text-xl text-[#A1A1AA] max-w-2xl leading-relaxed">
            A collection of project logs, engineering notes,
            development lessons, competitive programming
            insights, and things I&apos;m currently exploring.
          </p>
        </div>

        <div className="relative">
          <div className="absolute left-[9px] top-0 bottom-0 w-[2px] bg-[#241B35]" />

          <div className="space-y-16">
            {posts.map((post, index) => (
              <article
                key={post.slug}
                className="relative pl-12 group"
              >
                <div className="absolute left-0 top-2 w-5 h-5 rounded-full border-4 border-[#080611] bg-[#8B5CF6]" />

                <p className="text-sm text-[#71717A] mb-3">
                  {post.date}
                </p>

                <Link href={`/blog/${post.slug}`}>
                  <h2 className="text-3xl md:text-4xl font-bold text-[#F5F3FF] group-hover:text-[#C4B5FD] transition-colors">
                    {post.title}
                  </h2>
                </Link>

                <p className="mt-4 text-lg text-[#A1A1AA] max-w-2xl leading-relaxed">
                  {post.description}
                </p>

                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-2 mt-6 font-medium text-[#A78BFA] hover:text-[#C4B5FD] transition-colors"
                >
                  Read Entry
                  <ArrowUpRight className="h-4 w-4" />
                </Link>

                {index !== posts.length - 1 && (
                  <div className="mt-12 border-b border-[#241B35]" />
                )}
              </article>
            ))}
          </div>
        </div>

        <div className="mt-32 border-t border-[#241B35] pt-12">
          <p className="text-[#71717A] max-w-xl">
            Most entries are written while building projects,
            learning new technologies, or documenting lessons
            that I don&apos;t want Future Harsh to forget.
          </p>
        </div>
      </section>
    </main>
  );
}
