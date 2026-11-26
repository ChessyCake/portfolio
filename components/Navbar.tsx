"use client"

import Link from "next/link";
import { useState } from "react";
import { CiMenuBurger } from "react-icons/ci";
import { RxCross1 } from "react-icons/rx";


export default function Navbar() {

  const[mobile, setMobile] = useState(false)

  return (
    <nav className="flex justify-between items-center px-4 md:px-10 py-4 bg-[#0B0815] border-b border-[#29213A] text-[#F5F3FF]">
      
      <Link href="/">
      <div className="font-signature relative">
            <h1 className="text-2xl md:text-3xl font-bold ">Harsh Raj Minj</h1>
            <svg
  // width="300"
  height="60"
  viewBox="0 0 240 40"
  xmlns="http://www.w3.org/2000/svg"
  className="absolute -bottom-6 w-[240px] md:w-[300px]"
>
  <path
    d="M5 25
       C40 15, 70 35, 110 25
       C140 18, 170 20, 200 25"
    stroke="#8B5CF6"
    strokeWidth="2.5"
    fill="none"
    strokeLinecap="round"
  />

  <path
    d="M210 12
       L212 17
       L217 19
       L212 21
       L210 26
       L208 21
       L203 19
       L208 17
       Z"
    fill="#8B5CF6"
  />
</svg>
      </div>
      </Link>


  
      <div className="hidden gap-8 font-medium md:flex flex-row">
          <button className="hover:text-[#C4B5FD] hover:border-b-2 hover:border-b-[#C4B5FD] cursor-pointer transition-colors"><Link href="/about">About</Link></button>
          <button className="hover:text-[#C4B5FD] hover:border-b-2 hover:border-b-[#C4B5FD] cursor-pointer transition-colors"><Link href="/projects">Projects</Link></button>
          <button className="hover:text-[#C4B5FD] hover:border-b-2 hover:border-b-[#C4B5FD] cursor-pointer transition-colors"><Link href="/blog">Blog</Link></button>
          <button className="hover:text-[#C4B5FD] hover:border-b-2 hover:border-b-[#C4B5FD] cursor-pointer transition-colors"><Link href="/resume.pdf" target="_blank">Resume</Link></button>
          <button className="p-2 bg-transparent border border-[#8B5CF6] text-[#F5F3FF] rounded-lg cursor-pointer hover:bg-[#7C3AED] transition-all duration-300"><Link href="/connect">Lets Connect</Link></button>
      </div>

         <div className="md:hidden flex flex-col items-end transition-transform" onClick={()=> setMobile(!mobile)}>
          { !mobile ? <CiMenuBurger size={25} className="text-[#F5F3FF]" />: <div className="bg-[#130F20] border border-[#29213A] p-2 rounded-full"><RxCross1 color="#F5F3FF" /></div>}

        {mobile && <div className="flex flex-col items-end gap-4 font-medium md:hidden py-4">
          <button className="hover:text-[#C4B5FD] hover:border-b-2 hover:border-b-[#C4B5FD] cursor-pointer border-b border-[#241B35]"><Link href="/about">About</Link></button>
          <button className="hover:text-[#C4B5FD] hover:border-b-2 hover:border-b-[#C4B5FD] cursor-pointer border-b border-[#241B35]"><Link href="/projects">Projects</Link></button>
          <button className="hover:text-[#C4B5FD] hover:border-b-2 hover:border-b-[#C4B5FD] cursor-pointer border-b border-[#241B35]"><Link href="/blog">Blog</Link></button>
          <button className="hover:text-[#C4B5FD] hover:border-b-2 hover:border-b-[#C4B5FD] cursor-pointer border-b border-[#241B35]"><Link href="/resume.pdf" target="_blank">Resume</Link></button>
          <button className="px-2 py-1 bg-transparent border border-[#8B5CF6] text-[#F5F3FF] rounded-lg cursor-pointer hover:bg-[#7C3AED] transition-all duration-300"><Link href="/connect">Lets Connect</Link></button>
        </div>}

        </div>

    </nav>
  )
}
