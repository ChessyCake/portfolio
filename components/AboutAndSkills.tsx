import { IoCalendarOutline } from "react-icons/io5";
import { FaGraduationCap } from "react-icons/fa";

import { IoLogoJavascript } from "react-icons/io5";
import { BsTypescript } from "react-icons/bs";
import { FaReact,FaNodeJs  } from "react-icons/fa";
import { SiMongodb } from "react-icons/si";
import { BiLogoPostgresql } from "react-icons/bi";
import { FaGolang } from "react-icons/fa6";
import { TbBrandCpp } from "react-icons/tb";

export default function AboutAndSkills() {
  return (
    <div className="border-b border-[#241B35] md:border-b-0 max-w-6xl mx-auto flex justify-center flex-col md:flex-row py-2">

        <div className=" w-full max-w-[500px] md:border-r md:border-[#241B35] px-4 md:px-10 py-6">

            <h1 className="text-base font-semibold text-[#F5F3FF]">ABOUT ME</h1>
                <div className="border w-[40px] border-[#8B5CF6]"></div>

            <p className="my-2 text-[#A1A1AA]">
                I&apos;m a computer science student who enjoys building things for the web and I&apos;m currently focused on full-stack develpoment. Devops, and contributing to open source
            </p>

                <h3 className="flex items-center gap-2 text-sm py-2 text-[#C4B5FD]"><IoCalendarOutline size={20} className="text-[#A78BFA]" />Born on 19th January 2008</h3>
                <h3 className="flex items-center gap-2 text-sm text-[#C4B5FD]"><FaGraduationCap size={20} className="text-[#A78BFA]" />B.Tech in Computer Science (2025-2029)</h3>

        </div>


        <div className="px-4 md:px-10 py-6 w-full max-w-[500px]">

            <h1 className="text-base font-semibold text-[#F5F3FF]">SKILLS</h1>
            <div className="border w-[40px] border-[#8B5CF6]"></div>
            <div className="flex gap-4 py-2 flex-wrap">
                <span className="flex items-center gap-2 border border-[#29213A] hover:border-[#6D4BC3] rounded-lg px-3 py-1 bg-[#1A142B] text-[#DDD6FE] transition-colors"><IoLogoJavascript className="text-[#A78BFA]" />Javascript</span>
                <span className="flex items-center gap-2 border border-[#29213A] hover:border-[#6D4BC3] rounded-lg px-3 py-1 bg-[#1A142B] text-[#DDD6FE] transition-colors"><BsTypescript className="text-[#A78BFA]" />Typescript</span>
                <span className="flex items-center gap-2 border border-[#29213A] hover:border-[#6D4BC3] rounded-lg px-3 py-1 bg-[#1A142B] text-[#DDD6FE] transition-colors"><FaReact className="text-[#A78BFA]" />React</span>
                <span className="flex items-center gap-2 border border-[#29213A] hover:border-[#6D4BC3] rounded-lg px-3 py-1 bg-[#1A142B] text-[#DDD6FE] transition-colors"><FaNodeJs className="text-[#A78BFA]" />NodeJS</span>
                <span className="flex items-center gap-2 border border-[#29213A] hover:border-[#6D4BC3] rounded-lg px-3 py-1 bg-[#1A142B] text-[#DDD6FE] transition-colors"><SiMongodb className="text-[#A78BFA]" />MongoDB</span>
                <span className="flex items-center gap-2 border border-[#29213A] hover:border-[#6D4BC3] rounded-lg px-3 py-1 bg-[#1A142B] text-[#DDD6FE] transition-colors"><BiLogoPostgresql className="text-[#A78BFA]" />PostgreSQL</span>
                <span className="flex items-center gap-2 border border-[#29213A] hover:border-[#6D4BC3] rounded-lg px-3 py-1 bg-[#1A142B] text-[#DDD6FE] transition-colors"><FaGolang className="text-[#A78BFA]" />Golang</span>
                <span className="flex items-center gap-2 border border-[#29213A] hover:border-[#6D4BC3] rounded-lg px-3 py-1 bg-[#1A142B] text-[#DDD6FE] transition-colors"><TbBrandCpp className="text-[#A78BFA]" />C++</span>
            </div>

        </div>


    </div>
  )
}
