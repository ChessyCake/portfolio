import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import codeforecesradar from "@/assets/codeforcesradar.png"
import { RiNextjsFill } from "react-icons/ri";
import { BiLogoPostgresql } from "react-icons/bi";
import { FaGolang } from "react-icons/fa6";

export default function FeaturedProject() {
  return (
    <div className="border border-[#29213A] hover:border-[#6D4BC3] transition-colors rounded-xl overflow-hidden bg-[#130F20]">
                <h1 className="text-lg font-semibold text-[#F5F3FF] px-2 md:px-10 md:py-5 mt-4 flex flex-col">
                  Featured Projects
                  <span className="w-[100px] border border-[#8B5CF6]"></span>
                </h1>
      <div className="grid md:grid-cols-[320px_1fr]">
      
        <div className="border-b md:border-b-0 md:border-r border-[#241B35] p-6">
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-3xl font-semibold">
             
            </h2>
          </div>

          <div className="group mb-5">
            <div className="overflow-hidden rounded-xl border border-[#29213A]">
              <Image
                src={codeforecesradar}
                alt="a codeforces activity tracker app"
                width={600}
                height={400}
                className="
                  w-full
                  object-cover
                  transition-all
                  duration-500
                  group-hover:scale-105
                "
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-5">
            <span className="border border-[#29213A] bg-[#1A142B] text-[#DDD6FE] rounded-full px-3 py-1 text-sm flex items-center gap-2">
              <RiNextjsFill size={24} className="text-[#A78BFA]" />
              Next.js
            </span>

            <span className="border border-[#29213A] bg-[#1A142B] text-[#DDD6FE] rounded-full px-3 py-1 text-sm flex items-center gap-2">
              <BiLogoPostgresql size={24} className="text-[#A78BFA]" />
              PostgreSQL
            </span>

            <span className="border border-[#29213A] bg-[#1A142B] text-[#DDD6FE] rounded-full px-3 py-1 text-sm flex items-center gap-2">
              <FaGolang size={24} className="text-[#A78BFA]" />
              Golang
            </span>
          </div>

          <div className="flex gap-5">
            <a
              href="#"
              className="
                flex items-center gap-2
                text-[#A78BFA]
                hover:text-[#C4B5FD]
                hover:underline
              "
            >
              <FaGithub />
              Github
            </a>

            <a
              href="#"
              className="
                flex items-center gap-2
                text-[#A78BFA]
                hover:text-[#C4B5FD]
                hover:underline
              "
            >
              <FiExternalLink />
              Live Demo
            </a>
          </div>
        </div>
      
      
        <div className="p-6 md:p-8">
          <h3 className="text-xl font-semibold text-[#F5F3FF]">
            Codeforces live
          </h3>
          <p className="text-[#A1A1AA]">
           A platform built out to track the realtime submission telementry all over the world and filter out and show the submissions made in past 24 hours where you can filter out the data according to your country, city and organization
          </p>

          <div className="my-2 font-semibold text-[#C4B5FD]">
            <h4 className="font-medium mb-2 flex flex-col">
              Highlights:
              <span className="w-[50px] border border-[#8B5CF6]"></span>
            </h4>
            <ul className="text-[#A1A1AA] list-none">

    <li>Uses golang concurrency to map out the data coming from codeforces api</li>
    <li>Uses Postgres relationDB to to query data fast</li>
    <li>updates in realtime</li>


            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
