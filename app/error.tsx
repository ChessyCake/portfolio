"use client";
import { PiStarFour } from "react-icons/pi";
export default function Error({
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="min-h-screen flex items-center justify-center bg-transparent px-6">
      <div className="max-w-xl w-full text-center">

        <div className="text-[#A78BFA] text-4xl mb-4">
          <PiStarFour color="#A78BFA" />
        </div>

        <h1 className="text-7xl font-bold text-[#F5F3FF]">
          500
        </h1>

        <h2 className="text-3xl font-semibold mt-4 text-[#F5F3FF]">
          Runtime Error
        </h2>

        <div className="mt-8 border border-[#29213A] bg-[#130F20] rounded-2xl p-6 text-left">
          <p className="font-medium text-[#F5F3FF]">
            Verdict:
          </p>

          <p className="mt-2 text-[#A78BFA] font-semibold">
            RUNTIME_ERROR
          </p>

          <div className="border-t border-[#241B35] mt-4 pt-4 text-[#A1A1AA]">
            Something unexpected happened while rendering this page.
          </div>
        </div>

        <button
          onClick={() => reset()}
          className="mt-8 px-6 py-3 rounded-xl bg-[#7C3AED] hover:bg-[#8B5CF6] text-[#F5F3FF] transition-colors cursor-pointer"
        >
          Re-run
        </button>
      </div>
    </main>
  );
}
