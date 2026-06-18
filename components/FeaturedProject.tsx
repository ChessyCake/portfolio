import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import codeforecesradar from "@/assets/codeforcesradar.png"
import { RiNextjsFill } from "react-icons/ri";
import { BiLogoPostgresql } from "react-icons/bi";
import { FaGolang } from "react-icons/fa6";

export default function FeaturedProject() {
  return (
    <div className="border-b border-b-black/20 rounded-xl overflow-hidden bg-white">
                <h1 className="text-lg font-semibold text-indigo-600 px-2 md:px-10 md:py-5 mt-4 flex flex-col">
                  Featured Projects
                  <span className="w-[100px] border"></span>
                </h1>
      <div className="grid md:grid-cols-[320px_1fr]">
      
        <div className="border-b md:border-b-0 md:border-r border-black/20 p-6">
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-3xl font-semibold">
             
            </h2>
          </div>

          <div className="group mb-5">
            <div className="overflow-hidden rounded-xl border border-black/10">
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
            <span className="border rounded-full px-3 py-1 text-sm flex items-center gap-2">
              <RiNextjsFill size={24} />
              Next.js
            </span>

            <span className="border rounded-full px-3 py-1 text-sm flex items-center gap-2">
              <BiLogoPostgresql size={24} />
              PostgreSQL
            </span>

            <span className="border rounded-full px-3 py-1 text-sm flex items-center gap-2">
              <FaGolang size={24} />
              Golang
            </span>
          </div>

          <div className="flex gap-5">
            <a
              href="#"
              className="
                flex items-center gap-2
                text-indigo-600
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
                text-indigo-600
                hover:underline
              "
            >
              <FiExternalLink />
              Live Demo
            </a>
          </div>
        </div>
      
      
        <div className="p-6 md:p-8">
          <h3 className="text-xl font-semibold">
            Codeforces live
          </h3>
          <p className="text-black/80">
           A platform built out to track the realtime submission telementry all over the world and filter out and show the submissions made in past 24 hours where you can filter out the data according to your country, city and organization
          </p>

          <div className="my-2 font-semibold text-indigo-700">
            <h4 className="font-medium mb-2 flex flex-col">
              Highlights:
              <span className="w-[50px] border"></span>
            </h4>
            <ul className="text-black/70 list-none">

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