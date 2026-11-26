import { FaRegStar } from "react-icons/fa";
export default function Loading() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-transparent">
      <div className="text-center">
        <div className="text-[#A78BFA] text-4xl animate-pulse mb-4">
          <FaRegStar color="#A78BFA" />
        </div>

        <h1 className="text-3xl font-bold text-[#F5F3FF]">
          Compiling...
        </h1>

        <p className="mt-3 text-[#A1A1AA]">
          Building something cool.
        </p>

        <div className="mt-8 flex justify-center">
          <div className="h-1 w-48 bg-[#1A142B] rounded-full overflow-hidden">
            <div className="h-full w-1/3 bg-[#8B5CF6] animate-pulse" />
          </div>
        </div>
      </div>
    </main>
  );
}
