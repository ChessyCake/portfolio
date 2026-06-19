"use client";
import { PiStarFour } from "react-icons/pi";
export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <main className="min-h-screen flex items-center justify-center bg-white px-6">
      <div className="max-w-xl w-full text-center">

        <div className="text-[#5B5AE6] text-4xl mb-4">
          <PiStarFour color="#5B5AE6" />
        </div>

        <h1 className="text-7xl font-bold">
          500
        </h1>

        <h2 className="text-3xl font-semibold mt-4">
          Runtime Error
        </h2>

        <div className="mt-8 border rounded-2xl p-6 text-left">
          <p className="font-medium">
            Verdict:
          </p>

          <p className="mt-2 text-red-500 font-semibold">
            RUNTIME_ERROR
          </p>

          <div className="border-t mt-4 pt-4 text-neutral-600">
            Something unexpected happened while rendering this page.
          </div>
        </div>

        <button
          onClick={() => reset()}
          className="mt-8 px-6 py-3 rounded-xl bg-black text-white hover:opacity-90"
        >
          Re-run
        </button>
      </div>
    </main>
  );
}