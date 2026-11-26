"use client"
import Image from "next/image";
import imdone from "@/assets/meme.webp";
import Link from "next/link";


export default function Experience() {

    
  return (
       <div>
    <section className="py-8">
      <h1 className="text-lg text-[#F5F3FF] font-semibold flex flex-col">
        Experience
        <span className="w-8 border border-[#8B5CF6]"></span>
      </h1>

      <div className="mt-6 border border-[#29213A] hover:border-[#6D4BC3] transition-colors bg-[#130F20] rounded-2xl p-6">
        <div className="flex flex-col md:flex-row items-center gap-8 justify-center">

    
          <div className="flex-shrink-0">
            <Image
              src={imdone}
              alt="Still learning"
              className="w-[220px] rounded-xl border border-[#29213A]"
            />
          </div>


          <div>
            <span className="text-[#C4B5FD] font-medium">
              Status Update
            </span>

            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-3 text-[#F5F3FF]">
              Still Learning :)
            </h2>

            <p className="text-[#A1A1AA] leading-7 max-w-xl">
              No internships yet, but I&apos;m actively building projects,
              learning DevOps, contributing to open source and preparing
              for opportunities. Hopefully this section won&apos;t stay empty
              for long.
            </p>

            <div className="mt-6 flex gap-3 flex-wrap">
              <span className="border border-[#29213A] bg-[#1A142B] text-[#DDD6FE] rounded-full px-3 py-1 text-sm">
                Open Source
              </span>

              <span className="border border-[#29213A] bg-[#1A142B] text-[#DDD6FE] rounded-full px-3 py-1 text-sm">
                DevOps
              </span>

              <span className="border border-[#29213A] bg-[#1A142B] text-[#DDD6FE] rounded-full px-3 py-1 text-sm">
                Full Stack
              </span>
            </div>

            <button
              className="
                mt-6
                bg-[#7C3AED]
                text-[#F5F3FF]
                px-5
                py-2
                rounded-lg
                hover:bg-[#8B5CF6] 
                transition-all
                cursor-pointer
              "
            >
              <Link href="/connect">
              Hire Me :)
              </Link>
            </button>
          </div>

        </div>
      </div>
    </section>
    </div>
  );
}
