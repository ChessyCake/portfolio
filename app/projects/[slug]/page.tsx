import { notFound } from "next/navigation";
import Link from "next/link";

const projects = {
  "cf-live": {
    title: "CF Live",
    year: "2026",
    description:
      "A real-time Codeforces analytics platform built using Go, PostgreSQL, Next.js and WebSockets.",

    problem:
      "I wanted a way to visualize Codeforces activity in real-time while also learning Go and backend architecture.",

    solution:
      "Built a system that continuously polls the Codeforces API, processes submissions, stores them in PostgreSQL, and broadcasts updates through WebSockets.",

    stack: ["Go", "PostgreSQL", "Next.js", "WebSockets"],

    learnings: [
      "Go fundamentals",
      "Database design",
      "WebSockets",
      "API polling",
      "System architecture",
    ],
  },

  "phylum-solutions": {
    title: "Phylum Solutions",
    year: "2026",
    description:
      "An educational platform with teacher and student dashboards.",

    problem:
      "Managing classes, announcements, notes and videos across multiple batches was difficult for educators.",

    solution:
      "Built a complete learning management platform with authentication, content management and scheduling features.",

    stack: [
      "Next.js",
      "Express",
      "MongoDB",
      "Firebase",
      "Cloudinary",
    ],

    learnings: [
      "Authentication",
      "Role-based access",
      "Full-stack architecture",
      "File uploads",
    ],
  },

  portfolio: {
    title: "Portfolio Website",
    year: "2026",
    description:
      "Personal website showcasing projects, blogs and technical journey.",

    problem:
      "Most portfolio websites feel generic and don't reflect the personality of the developer.",

    solution:
      "Designed and developed a minimal portfolio inspired by journals and engineering blogs.",

    stack: ["Next.js", "TailwindCSS", "TypeScript", "MDX"],

    learnings: [
      "UI design",
      "SEO",
      "MDX",
      "Performance optimization",
    ],
  },
};

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const project =
    projects[slug as keyof typeof projects];

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-transparent">
      <article className="max-w-4xl mx-auto px-6 py-24">
        <div className="w-16 h-[2px] bg-[#8B5CF6] mb-8" />

        <p className="text-[#A78BFA] font-medium">
          Project Case Study • {project.year}
        </p>

        <h1 className="mt-6 text-5xl md:text-7xl font-bold tracking-tight text-[#F5F3FF]">
          {project.title}
        </h1>

        <p className="mt-8 text-xl text-[#A1A1AA] leading-relaxed">
          {project.description}
        </p>


        <section className="mt-20">
          <h2 className="text-3xl font-bold mb-6 text-[#F5F3FF]">
            Problem
          </h2>

          <p className="text-[#A1A1AA] leading-8">
            {project.problem}
          </p>
        </section>

    
        <section className="mt-16">
          <h2 className="text-3xl font-bold mb-6 text-[#F5F3FF]">
            Solution
          </h2>

          <p className="text-[#A1A1AA] leading-8">
            {project.solution}
          </p>
        </section>


        <section className="mt-16">
          <h2 className="text-3xl font-bold mb-6 text-[#F5F3FF]">
            Tech Stack
          </h2>

          <div className="flex flex-wrap gap-3">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 border border-[#29213A] bg-[#1A142B] text-[#DDD6FE] rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>


        <section className="mt-16">
          <h2 className="text-3xl font-bold mb-6 text-[#F5F3FF]">
            What I Learned
          </h2>

          <ul className="space-y-3">
            {project.learnings.map((item) => (
              <li
                key={item}
                className="text-[#A1A1AA]"
              >
                • {item}
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-24 pt-10 border-t border-[#241B35]">
          <Link
            href="/projects"
            className="text-[#A78BFA] hover:text-[#C4B5FD] font-medium transition-colors"
          >
            ← Back to Projects
          </Link>
        </div>
      </article>
    </main>
  );
}
