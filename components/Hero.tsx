import me from "@/assets/me.jpg"
import Image from "next/image";
import { FaFileLines } from "react-icons/fa6";
import { FaGithub } from "react-icons/fa";

import { IoMdMail } from "react-icons/io";
import { LuMapPin } from "react-icons/lu";

export default function Hero() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_3fr] gap-8 lg:gap-20 px-4 md:px-8 lg:px-20  border-b border-black/20 pb-4">
        <div className="max-w-[500px]">
        <Image src={me} alt="A picture of Harsh Raj Minj" className="rounded-2xl w-[220px] md:w-[240px] mx-auto"></Image>
        </div>

        <div className="flex flex-col mt-5 max-w-[600px]">

            <span className="text-indigo-700 text-base md:text-lg lg:text-xl font-medium">Hello I&apos;m</span>
                <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold mb-2">
                    Harsh Raj Minj.

                    </h1>
            <span className="text-indigo-700 text-base font-medium md:text-lg lg:text-xl mb-2">CS student & developer Sophomore at @BITM</span>

            <p className="mb-4">Passionate about building scalable web applications and solving real-world problems. I love turning ideas into impactful digital experiences.</p>

            <div className="flex flex-col sm:flex-row gap-3">
                <button className="bg-black text-white p-2 rounded-lg flex justify-center items-center gap-2 px-4 text-sm cursor-pointer"><FaFileLines />View Resume</button>
                <button className="border text-black p-2 rounded-lg flex justify-center items-center gap-2 px-4 cursor-pointer"><FaGithub />Visit Github</button>
            </div>
            <div className="flex flex-col md:flex-row gap-2 md:gap-4">
                <p className="flex justify-center items-center gap-2 md:pr-4 my-4 md:border-r md:border-black"><IoMdMail />harshhraj2468@gmail.com</p>
                <p className="flex justify-center items-center gap-2">
                    <LuMapPin /> Ranchi, Jharkhand, india
                </p>
            </div>
        </div>
    </div>
  )
}
