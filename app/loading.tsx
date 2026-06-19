import { FaRegStar } from "react-icons/fa";
export default function Loading() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-white">
      <div className="text-center">
        <div className="text-[#5B5AE6] text-4xl animate-pulse mb-4">
          <FaRegStar color="#5B5AE6" />
        </div>

        <h1 className="text-3xl font-bold">
          Compiling...
        </h1>

        <p className="mt-3 text-neutral-600">
          Building something cool.
        </p>

        <div className="mt-8 flex justify-center">
          <div className="h-1 w-48 bg-neutral-200 rounded-full overflow-hidden">
            <div className="h-full w-1/3 bg-[#5B5AE6] animate-pulse" />
          </div>
        </div>
      </div>
    </main>
  );
}