import Link from "next/link";
import {
  Mail,
  FileText,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

export default function ConnectPage() {
  return (
    <main className="min-h-screen bg-white px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <div className="text-center">
          <span className="text-[#5B5AE6] text-4xl">✦</span>

          <h1 className="mt-4 text-5xl md:text-7xl font-bold tracking-tight">
            Let&apos;s Build Something Cool.
          </h1>

          <p className="mt-6 text-lg text-neutral-600 max-w-2xl mx-auto leading-relaxed">
            I&apos;m always open to discussing projects, internships,
            open-source contributions, startups, hackathons,
            or just having a good conversation about technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-20">

          <a
            href="mailto:h.rajminj@gmail.com"
            className="group border rounded-3xl p-8 hover:shadow-lg transition-all"
          >
            <Mail className="h-8 w-8 text-[#5B5AE6]" />

            <h3 className="mt-6 text-2xl font-semibold">
              Email
            </h3>

            <p className="mt-2 text-neutral-600">
              Reach out directly.
            </p>

            <div className="mt-4 flex items-center justify-between">
              <span>h.rajminj@gmail.com</span>
              <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
            </div>
          </a>

          <a
            href="https://linkedin.com/in/harsh-raj-minj-630351380"
            target="_blank"
            rel="noopener noreferrer"
            className="group border rounded-3xl p-8 hover:shadow-lg transition-all"
          >
            <FaLinkedin  className="h-8 w-8 text-[#5B5AE6]" />

            <h3 className="mt-6 text-2xl font-semibold">
              LinkedIn
            </h3>

            <p className="mt-2 text-neutral-600">
              Professional profile and networking.
            </p>

            <div className="mt-4 flex items-center justify-between">
              <span>Connect with me</span>
              <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
            </div>
          </a>

          <a
            href="https://github.com/chessycake"
            target="_blank"
            rel="noopener noreferrer"
            className="group border rounded-3xl p-8 hover:shadow-lg transition-all"
          >
            <FaGithub  className="h-8 w-8 text-[#5B5AE6]" />

            <h3 className="mt-6 text-2xl font-semibold">
              GitHub
            </h3>

            <p className="mt-2 text-neutral-600">
              Explore projects and contributions.
            </p>

            <div className="mt-4 flex items-center justify-between">
              <span>@chessycake</span>
              <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
            </div>
          </a>

          <Link
            href="/resume.pdf"
            target="_blank"
            className="group border rounded-3xl p-8 hover:shadow-lg transition-all"
          >
            <FileText className="h-8 w-8 text-[#5B5AE6]" />

            <h3 className="mt-6 text-2xl font-semibold">
              Resume
            </h3>

            <p className="mt-2 text-neutral-600">
              Download my latest resume.
            </p>

            <div className="mt-4 flex items-center justify-between">
              <span>View PDF</span>
              <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
            </div>
          </Link>
        </div>

        <div className="mt-24 border-t pt-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="text-2xl font-semibold">
                Currently Building
              </h2>

              <p className="mt-3 text-neutral-600 max-w-xl">
                Backend systems, full-stack applications,
                competitive programming skills, and open-source
                contributions from BIT Mesra.
              </p>
            </div>

            <div className="flex items-center gap-2 text-neutral-600">
              <MapPin className="h-5 w-5" />
              Ranchi, Jharkhand, India
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}