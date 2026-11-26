import Link from "next/link";
import { ArrowLeft, FileX } from "lucide-react";
export default function NotFound() {
  return (
    <main className="min-h-screen bg-transparent flex items-center justify-center px-6">
      <div className="max-w-2xl w-full text-center">
        <div className="text-[#A78BFA] text-4xl mb-4 animate-pulse flex">
         
        </div>

        <h1 className="text-8xl md:text-9xl font-bold tracking-tight text-[#F5F3FF]">
          404
        </h1>

        <h2 className="mt-4 text-2xl md:text-3xl font-semibold text-[#F5F3FF]">
          Submission Result
        </h2>

        <div className="mt-8 border border-[#29213A] bg-[#130F20] rounded-2xl p-6 text-left shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <FileX className="h-5 w-5 text-[#A78BFA]" />
            <span className="font-semibold text-[#F5F3FF]">
              Verdict
            </span>
          </div>

          <div className="space-y-3 text-[#A1A1AA]">
            <p>
              <span className="font-medium text-[#F5F3FF]">
                Status:
              </span>{" "}
              <span className="text-[#A78BFA] font-semibold">
                PAGE_NOT_FOUND
              </span>
            </p>

            <p>
              <span className="font-medium text-[#F5F3FF]">
                Time:
              </span>{" "}
              0 ms
            </p>

            <p>
              <span className="font-medium text-[#F5F3FF]">
                Memory:
              </span>{" "}
              0 KB
            </p>

            <div className="pt-2 border-t border-[#241B35]">
              The page you&apos;re looking for doesn&apos;t exist,
              was moved, or never compiled successfully.
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#7C3AED] hover:bg-[#8B5CF6] text-[#F5F3FF] px-6 py-3 font-medium transition"
          >
            <ArrowLeft className="h-4 w-4" />
            Resubmit
          </Link>

          <Link
            href="/#projects"
            className="inline-flex items-center justify-center rounded-xl border border-[#6D4BC3] text-[#F5F3FF] px-6 py-3 font-medium hover:bg-[#8B5CF6] hover:border-[#8B5CF6] transition"
          >
            View Projects
          </Link>
        </div>

        <p className="mt-8 text-sm text-[#71717A]">
          Looks like this route missed attendance.
        </p>
      </div>
    </main>
  );
}
