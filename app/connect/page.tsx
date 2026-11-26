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
    <main className="min-h-screen bg-transparent px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <div className="text-center">
          <span className="text-[#A78BFA] text-4xl">✦</span>

          <h1 className="mt-4 text-5xl md:text-7xl font-bold tracking-tight text-[#F5F3FF]">
            Let&apos;s Build Something Cool.
          </h1>

          <p className="mt-6 text-lg text-[#A1A1AA] max-w-2xl mx-auto leading-relaxed">
            I&apos;m always open to discussing projects, internships,
            open-source contributions, startups, hackathons,
            or just having a good conversation about technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-20">

          <a
            href="mailto:h.rajminj@gmail.com"
            className="group border border-[#29213A] bg-[#130F20] hover:border-[#6D4BC3] rounded-3xl p-8 hover:shadow-lg transition-all"
          >
            <Mail className="h-8 w-8 text-[#A78BFA]" />

            <h3 className="mt-6 text-2xl font-semibold text-[#F5F3FF]">
              Email
            </h3>

            <p className="mt-2 text-[#A1A1AA]">
              Reach out directly.
            </p>

            <div className="mt-4 flex items-center justify-between text-[#C4B5FD]">
              <span>h.rajminj@gmail.com</span>
              <ArrowUpRight className="text-[#A78BFA] group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
            </div>
          </a>

          <a
            href="https://linkedin.com/in/harsh-raj-minj-630351380"
            target="_blank"
            rel="noopener noreferrer"
            className="group border border-[#29213A] bg-[#130F20] hover:border-[#6D4BC3] rounded-3xl p-8 hover:shadow-lg transition-all"
          >
            <FaLinkedin  className="h-8 w-8 text-[#A78BFA]" />

            <h3 className="mt-6 text-2xl font-semibold text-[#F5F3FF]">
              LinkedIn
            </h3>

            <p className="mt-2 text-[#A1A1AA]">
              Professional profile and networking.
            </p>

            <div className="mt-4 flex items-center justify-between text-[#C4B5FD]">
              <span>Connect with me</span>
              <ArrowUpRight className="text-[#A78BFA] group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
            </div>
          </a>

          <a
            href="https://github.com/chessycake"
            target="_blank"
            rel="noopener noreferrer"
            className="group border border-[#29213A] bg-[#130F20] hover:border-[#6D4BC3] rounded-3xl p-8 hover:shadow-lg transition-all"
          >
            <FaGithub  className="h-8 w-8 text-[#A78BFA]" />

            <h3 className="mt-6 text-2xl font-semibold text-[#F5F3FF]">
              GitHub
            </h3>

            <p className="mt-2 text-[#A1A1AA]">
              Explore projects and contributions.
            </p>

            <div className="mt-4 flex items-center justify-between text-[#C4B5FD]">
              <span>@chessycake</span>
              <ArrowUpRight className="text-[#A78BFA] group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
            </div>
          </a>

          <Link
            href="/resume.pdf"
            target="_blank"
            className="group border border-[#29213A] bg-[#130F20] hover:border-[#6D4BC3] rounded-3xl p-8 hover:shadow-lg transition-all"
          >
            <FileText className="h-8 w-8 text-[#A78BFA]" />

            <h3 className="mt-6 text-2xl font-semibold text-[#F5F3FF]">
              Resume
            </h3>

            <p className="mt-2 text-[#A1A1AA]">
              Download my latest resume.
            </p>

            <div className="mt-4 flex items-center justify-between text-[#C4B5FD]">
              <span>View PDF</span>
              <ArrowUpRight className="text-[#A78BFA] group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
            </div>
          </Link>
        </div>

        <div className="mt-24 border-t border-[#241B35] pt-12">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h2 className="text-2xl font-semibold text-[#F5F3FF]">
                Currently Building
              </h2>

              <p className="mt-3 text-[#A1A1AA] max-w-xl">
                Backend systems, full-stack applications,
                competitive programming skills, and open-source
                contributions from BIT Mesra.
              </p>
            </div>

            <div className="flex items-center gap-2 text-[#A1A1AA]">
              <MapPin className="h-5 w-5 text-[#A78BFA]" />
              Ranchi, Jharkhand, India
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
