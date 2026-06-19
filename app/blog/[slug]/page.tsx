import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getPostBySlug } from "@/lib/blog";

export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const post = getPostBySlug(slug);

  return (
    <main className="min-h-screen bg-white">
      <article className="max-w-4xl mx-auto px-6 py-24">
     
        <div className="mb-20">
          <div className="w-16 h-[2px] bg-[#5B5AE6] mb-8" />

          <div className="flex items-center gap-3 text-sm text-neutral-500">
            <span>Engineering Journal</span>
            <span>•</span>
            <span>{post.frontmatter.date}</span>
          </div>

          <h1 className="mt-6 text-5xl md:text-7xl font-bold tracking-tight leading-none">
            {post.frontmatter.title}
          </h1>

          <p className="mt-8 text-xl md:text-2xl text-neutral-600 leading-relaxed max-w-3xl">
            {post.frontmatter.description}
          </p>
        </div>

     
        <div
          className="
            prose
            prose-lg
            max-w-none

            prose-headings:font-bold
            prose-headings:tracking-tight

            prose-h2:text-3xl
            prose-h2:mt-16
            prose-h2:mb-6

            prose-h3:text-2xl
            prose-h3:mt-12

            prose-p:text-neutral-700
            prose-p:leading-8

            prose-li:text-neutral-700

            prose-strong:text-black

            prose-blockquote:border-l-4
            prose-blockquote:border-[#5B5AE6]
            prose-blockquote:text-neutral-700

            prose-code:text-[#5B5AE6]

            prose-a:text-[#5B5AE6]
            prose-a:no-underline
            hover:prose-a:underline
          "
        >
          <MDXRemote source={post.content} />
        </div>

    
        <div className="mt-24 pt-10 border-t">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[#5B5AE6] font-medium hover:gap-3 transition-all"
          >
            ← Back to Journal
          </Link>
        </div>
      </article>
    </main>
  );
}