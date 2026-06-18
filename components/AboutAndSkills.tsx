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
    <div className="border-b md:border-b-0 max-w-6xl mx-auto flex justify-center flex-col md:flex-row py-2">

        <div className=" w-full max-w-[500px] md:border-r md:border-black/40 px-4 md:px-10 py-6">

            <h1 className="text-base font-semibold text-indigo-700">ABOUT ME</h1>
                <div className="border w-[40px] border-indigo-700"></div>

            <p className="my-2">
                I&apos;m a computer science student who enjoys building things for the web and I&apos;m currently focused on full-stack develpoment. Devops, and contributing to open source
            </p>

                <h3 className="flex items-center gap-2 text-sm py-2"><IoCalendarOutline size={20} />Born on 19th January 2008</h3>
                <h3 className="flex items-center gap-2 text-sm"><FaGraduationCap size={20} />B.Tech in Computer Science (2025-2029)</h3>

        </div>


        <div className="px-4 md:px-10 py-6 w-full max-w-[500px]">

            <h1 className="text-base font-semibold text-indigo-700">SKILLS</h1>
            <div className="border w-[40px] border-indigo-700"></div>
            <div className="flex gap-4 py-2 flex-wrap">
                <span className="flex items-center gap-2 border border-black/40 rounded-lg px-3 py-1 bg-white"><IoLogoJavascript />Javascript</span>
                <span className="flex items-center gap-2 border border-black/40 rounded-lg px-3 py-1 bg-white"><BsTypescript />Typescript</span>
                <span className="flex items-center gap-2 border border-black/40 rounded-lg px-3 py-1 bg-white"><FaReact />React</span>
                <span className="flex items-center gap-2 border border-black/40 rounded-lg px-3 py-1 bg-white"><FaNodeJs />NodeJS</span>
                <span className="flex items-center gap-2 border border-black/40 rounded-lg px-3 py-1 bg-white"><SiMongodb />MongoDB</span>
                <span className="flex items-center gap-2 border border-black/40 rounded-lg px-3 py-1 bg-white"><BiLogoPostgresql />PostgreSQL</span>
                <span className="flex items-center gap-2 border border-black/40 rounded-lg px-3 py-1 bg-white"><FaGolang />Golang</span>
                <span className="flex items-center gap-2 border border-black/40 rounded-lg px-3 py-1 bg-white"><TbBrandCpp />C++</span>
            </div>

        </div>


    </div>
  )
}
