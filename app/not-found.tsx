import Link from "next/link";
import { ArrowLeft, FileX } from "lucide-react";
export default function NotFound() {
  return (
    <main className="min-h-screen bg-white flex items-center justify-center px-6">
      <div className="max-w-2xl w-full text-center">
        <div className="text-[#5B5AE6] text-4xl mb-4 animate-pulse flex">
         
        </div>

        <h1 className="text-8xl md:text-9xl font-bold tracking-tight">
          404
        </h1>

        <h2 className="mt-4 text-2xl md:text-3xl font-semibold">
          Submission Result
        </h2>

        <div className="mt-8 border rounded-2xl p-6 text-left shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <FileX className="h-5 w-5 text-[#5B5AE6]" />
            <span className="font-semibold">
              Verdict
            </span>
          </div>

          <div className="space-y-3 text-neutral-700">
            <p>
              <span className="font-medium">
                Status:
              </span>{" "}
              <span className="text-[#5B5AE6] font-semibold">
                PAGE_NOT_FOUND
              </span>
            </p>

            <p>
              <span className="font-medium">
                Time:
              </span>{" "}
              0 ms
            </p>

            <p>
              <span className="font-medium">
                Memory:
              </span>{" "}
              0 KB
            </p>

            <div className="pt-2 border-t">
              The page you&apos;re looking for doesn&apos;t exist,
              was moved, or never compiled successfully.
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-black text-white px-6 py-3 font-medium hover:opacity-90 transition"
          >
            <ArrowLeft className="h-4 w-4" />
            Resubmit
          </Link>

          <Link
            href="/#projects"
            className="inline-flex items-center justify-center rounded-xl border px-6 py-3 font-medium hover:bg-neutral-50 transition"
          >
            View Projects
          </Link>
        </div>

        <p className="mt-8 text-sm text-neutral-500">
          Looks like this route missed attendance.
        </p>
      </div>
    </main>
  );
}