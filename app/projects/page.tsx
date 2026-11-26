import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "CF Live",
    year: "2026",
    status: "Completed",
    description:
      "Real-time Codeforces analytics platform built with Go, PostgreSQL, Next.js and WebSockets.",
    stack: ["Go", "PostgreSQL", "Next.js", "WebSockets"],
    href: "/projects/cf-live",
  },
  {
    title: "Phylum Solutions",
    year: "2026",
    status: "Completed",
    description:
      "Full-stack educational platform with dedicated teacher and student portals.",
    stack: ["Next.js", "Express", "MongoDB", "Firebase"],
    href: "/projects/phylum-solutions",
  },
  {
    title: "Portfolio Website",
    year: "2026",
    status: "Active",
    description:
      "Personal website documenting projects, blogs, and my journey as a developer.",
    stack: ["Next.js", "TailwindCSS", "MDX"],
    href: "/projects/portfolio",
  },
];

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-transparent">
      <section className="max-w-6xl mx-auto px-6 py-24">

        <div className="mb-28">
          <div className="w-16 h-[2px] bg-[#8B5CF6] mb-6" />

          <p className="uppercase tracking-[0.2em] text-sm font-medium text-[#A78BFA]">
            Project Archive
          </p>

          <h1 className="mt-4 text-6xl md:text-8xl font-bold tracking-tight leading-none text-[#F5F3FF]">
            Things I&apos;ve
            <br />
            built.
          </h1>

          <p className="mt-8 text-xl text-[#A1A1AA] max-w-2xl leading-relaxed">
            A collection of products, experiments, and engineering
            projects I&apos;ve worked on while learning software development.
          </p>
        </div>


        <div className="space-y-14">
          {projects.map((project) => (
            <Link
              key={project.title}
              href={project.href}
              className="group block"
            >
              <article className="border-b border-[#241B35] pb-12">
                <div className="flex flex-col md:flex-row md:justify-between gap-6">
                  <div className="max-w-3xl">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-sm text-[#71717A]">
                        {project.year}
                      </span>

                      <span className="w-1 h-1 rounded-full bg-[#71717A]" />

                      <span
                        className={`text-sm ${
                          project.status === "Active"
                            ? "text-[#A78BFA]"
                            : "text-[#71717A]"
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>

                    <h2 className="text-4xl font-bold tracking-tight text-[#F5F3FF] group-hover:text-[#C4B5FD] transition-colors">
                      {project.title}
                    </h2>

                    <p className="mt-4 text-lg text-[#A1A1AA] leading-relaxed">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mt-6">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-sm border border-[#29213A] bg-[#1A142B] text-[#DDD6FE] rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="flex items-center gap-2 text-[#A78BFA] group-hover:text-[#C4B5FD] font-medium transition-colors">
                      View Project
                      <ArrowUpRight className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        <div className="mt-28 pt-10 border-t border-[#241B35]">
          <p className="text-[#71717A] max-w-xl leading-relaxed">
            Most of these projects started from curiosity,
            learning goals, or problems I wanted to solve for myself.
            Each project taught me something different about software,
            systems, and product development.
          </p>
        </div>
      </section>
    </main>
  );
}
