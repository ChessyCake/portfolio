import me from "@/assets/me.jpg"
import Image from "next/image";
import { FaFileLines } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";

import { IoMdMail } from "react-icons/io";
import { LuMapPin } from "react-icons/lu";
import Link from "next/link";

export default function Hero() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_3fr] gap-8 lg:gap-20 px-4 md:px-8 lg:px-20  border-b border-[#241B35] pb-4">
        <div className="max-w-[500px]">
        <Image src={me} alt="A picture of Harsh Raj Minj" className="rounded-2xl w-[220px] md:w-[240px] mx-auto border border-[#6D4BC3]/60 shadow-[0_0_40px_rgba(124,58,237,0.16)]"></Image>
        </div>

        <div className="flex flex-col mt-5 max-w-[600px]">

            <span className="text-[#A78BFA] text-base md:text-lg lg:text-xl font-medium">Hello I&apos;m</span>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold mb-2 text-[#F5F3FF]">
                    Harsh Raj Minj.

                    </h1>
            <span className="text-[#C4B5FD] text-base font-medium md:text-lg lg:text-xl mb-2">CS student & developer Sophomore at @BITM</span>

            <p className="mb-4 text-[#A1A1AA]">Passionate about building scalable web applications and solving real-world problems. I love turning ideas into impactful digital experiences.</p>

            <div className="flex flex-col sm:flex-row gap-3 items-center">
                <Link href="/resume.pdf" target="_blank"><button className="bg-[#7C3AED] hover:bg-[#8B5CF6] text-[#F5F3FF] p-2 rounded-lg flex justify-center items-center gap-2 px-4 text-sm cursor-pointer transition-all duration-300"><FaFileLines />View Resume</button></Link>
                
                <Link href="https://github.com/chessyCake" target="_blank"><button className="border border-[#6D4BC3] bg-transparent text-[#F5F3FF] rounded-lg flex justify-center py-2 items-center gap-2 px-4 cursor-pointer hover:bg-[#8B5CF6] hover:border-[#8B5CF6] transition-all duration-300"><FaGithub />Visit Github</button></Link>
            </div>
            <div className="flex flex-col md:flex-row gap-2 md:gap-4 text-[#A1A1AA]">
                <Link href="mailto:harshhraj2468@gmail.com" target="_blank"><p className="flex justify-center items-center gap-2 md:pr-4 my-4 md:border-r md:border-[#241B35] hover:text-[#C4B5FD] transition-colors"><IoMdMail className="text-[#A78BFA]" />harshhraj2468@gmail.com</p></Link>
                <p className="flex justify-center items-center gap-2">
                    <LuMapPin className="text-[#A78BFA]" /> Ranchi, Jharkhand, india
                </p>
            </div>
        </div>
    </div>
  )
}
