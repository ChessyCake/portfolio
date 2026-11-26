import { FaGithub } from "react-icons/fa";
import { TbTerminal2 } from "react-icons/tb";
import { Bug } from "lucide-react";

import {
  getGithubStats,
  getTopLanguage,
} from "@/lib/github";

export default async function Stats() {
  const github = await getGithubStats();
  const language = await getTopLanguage();

  return (
    <div className="px-4 md:px-6 py-4">
      <h1 className="text-lg text-[#F5F3FF] font-semibold flex flex-col">
        Stats
        <span className="w-8 border border-[#8B5CF6]"></span>
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        

<div className="border border-[#29213A] bg-[#130F20] hover:border-[#6D4BC3] rounded-xl p-5 hover:-translate-y-1 hover:shadow-md transition-all duration-300">
  <Bug size={24} className="text-[#A78BFA]" />

  <h2 className="text-3xl font-bold mt-3 text-[#F5F3FF]">
    ∞
  </h2>

  <p className="text-[#A1A1AA] text-sm">
    Times it worked on localhost
  </p>
</div>


        <div className="border border-[#29213A] bg-[#130F20] hover:border-[#6D4BC3] rounded-xl p-5 hover:-translate-y-1 hover:shadow-md transition-all duration-300">
          <FaGithub size={24} className="text-[#A78BFA]" />

          <h2 className="text-3xl font-bold mt-3 text-[#F5F3FF]">
            {github.repos}
          </h2>

          <p className="text-[#A1A1AA] text-sm">
            Public Repositories
          </p>
        </div>


        <div className="border border-[#29213A] bg-[#130F20] hover:border-[#6D4BC3] rounded-xl p-5 hover:-translate-y-1 hover:shadow-md transition-all duration-300">
          <TbTerminal2 size={24} className="text-[#A78BFA]" />

          <h2 className="text-3xl font-bold mt-3 text-[#F5F3FF]">
            {language}
          </h2>

          <p className="text-[#A1A1AA] text-sm">
            Most Used Language
          </p>
        </div>

      </div>
    </div>
  );
}
