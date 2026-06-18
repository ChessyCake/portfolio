import { PiCode } from "react-icons/pi";
import { FaGithub } from "react-icons/fa";
import { SiCodeforces } from "react-icons/si";


export default function Stats() {
  return (
    <div className="px-4 md:px-6 py-4">
      <h1 className="text-lg text-indigo-700 font-semibold flex flex-col">
        Stats
        <span className="w-8 border border-indigo-700"></span>
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        
        <div className="border border-black/10 rounded-xl p-5 hover:-translate-y-1 transition-all duration-300">
          <PiCode size={24} />
          <h2 className="text-3xl font-bold mt-3">5+</h2>
          <p className="text-black/60 text-sm">Projects Built</p>
        </div>

        <div className="border border-black/10 rounded-xl p-5 hover:-translate-y-1 transition-all duration-300">
          <FaGithub size={24} />
          <h2 className="text-3xl font-bold mt-3">100+</h2>
          <p className="text-black/60 text-sm">Contributions</p>
        </div>

        <div className="border border-black/10 rounded-xl p-5 hover:-translate-y-1 transition-all duration-300">
          <SiCodeforces size={24} />
          <h2 className="text-3xl font-bold mt-3">1310</h2>
          <p className="text-black/60 text-sm">Codeforces Rating</p>
        </div>

      </div>
    </div>
  );
}