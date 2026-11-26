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
    <main className="min-h-screen bg-transparent">
      <article className="max-w-4xl mx-auto px-6 py-24">
     
        <div className="mb-20">
          <div className="w-16 h-[2px] bg-[#8B5CF6] mb-8" />

          <div className="flex items-center gap-3 text-sm text-[#71717A]">
            <span className="text-[#A78BFA]">Engineering Journal</span>
            <span>•</span>
            <span>{post.frontmatter.date}</span>
          </div>

          <h1 className="mt-6 text-5xl md:text-7xl font-bold tracking-tight leading-none text-[#F5F3FF]">
            {post.frontmatter.title}
          </h1>

          <p className="mt-8 text-xl md:text-2xl text-[#A1A1AA] leading-relaxed max-w-3xl">
            {post.frontmatter.description}
          </p>
        </div>

     
        <div
          className="
            mdx-prose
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

            prose-p:text-[#A1A1AA]
            prose-p:leading-8

            prose-li:text-[#A1A1AA]

            prose-strong:text-[#F5F3FF]

            prose-blockquote:border-l-4
            prose-blockquote:border-[#8B5CF6]
            prose-blockquote:text-[#C4B5FD]

            prose-code:text-[#C4B5FD]

            prose-a:text-[#A78BFA]
            prose-a:no-underline
            hover:prose-a:underline
          "
        >
          <MDXRemote source={post.content} />
        </div>

    
        <div className="mt-24 pt-10 border-t border-[#241B35]">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[#A78BFA] hover:text-[#C4B5FD] font-medium hover:gap-3 transition-all"
          >
            ← Back to Journal
          </Link>
        </div>
      </article>
    </main>
  );
}
