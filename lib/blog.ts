import fs from "fs";
import path from "path";
import matter from "gray-matter";

type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
};


const postsDirectory = path.join(process.cwd(), "content");

export function getAllPosts(): Post[] {
  const files = fs.readdirSync(postsDirectory);

  return files.map((file) => {
    const slug = file.replace(".mdx", "");

    const fullPath = path.join(postsDirectory, file);

    const content = fs.readFileSync(fullPath, "utf8");

    const { data } = matter(content);

    return {
      slug,
      title: data.title as string,
      description: data.description as string,
      date: data.date as string,
    };
  });
}

export function getPostBySlug(slug: string) {
  const fullPath = path.join(
    postsDirectory,
    `${slug}.mdx`
  );

  const source = fs.readFileSync(
    fullPath,
    "utf8"
  );

  const { data, content } = matter(source);

  return {
    frontmatter: data,
    content,
  };
}