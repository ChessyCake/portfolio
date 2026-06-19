"use client"

import Link from "next/link";
import { useState } from "react";
import { CiMenuBurger } from "react-icons/ci";
import { RxCross1 } from "react-icons/rx";


export default function Navbar() {

  const[mobile, setMobile] = useState(false)

  return (
    <nav className="flex justify-between items-center px-4 md:px-10 py-4">
      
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
    stroke="#5B5CE2"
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
    fill="#5B5CE2"
  />
</svg>
      </div>
      </Link>


  
      <div className="hidden gap-8 font-medium md:flex flex-row">
          <button className="hover:border-b-2 hover:border-b-indigo-600 cursor-pointer"><Link href="/about">About</Link></button>
          <button className="hover:border-b-2 hover:border-b-indigo-600 cursor-pointer"><Link href="/projects">Projects</Link></button>
          <button className="hover:border-b-2 hover:border-b-indigo-600 cursor-pointer"><Link href="/blog">Blog</Link></button>
          <button className="hover:border-b-2 hover:border-b-indigo-600 cursor-pointer"><Link href="/resume.pdf" target="_blank">Resume</Link></button>
          <button className="p-2 bg-[#212121] text-white rounded-lg cursor-pointer hover:bg-indigo-600 transition-all duration-300"><Link href="/connect">Lets Connect</Link></button>
      </div>

         <div className="md:hidden flex flex-col items-end transition-transform" onClick={()=> setMobile(!mobile)}>
          { !mobile ? <CiMenuBurger size={25} />: <div className="bg-black p-2 rounded-full"><RxCross1 color="white" /></div>}

        {mobile && <div className="flex flex-col items-end gap-4 font-medium md:hidden py-4">
          <button className="hover:border-b-2 hover:border-b-indigo-600 cursor-pointer border-b"><Link href="/about">About</Link></button>
          <button className="hover:border-b-2 hover:border-b-indigo-600 cursor-pointer border-b"><Link href="/projects">Projects</Link></button>
          <button className="hover:border-b-2 hover:border-b-indigo-600 cursor-pointer border-b"><Link href="/blog">Blog</Link></button>
          <button className="hover:border-b-2 hover:border-b-indigo-600 cursor-pointer border-b"><Link href="/resume.pdf" target="_blank">Resume</Link></button>
          <button className="px-2 py-1 bg-[#212121] text-white rounded-lg cursor-pointer hover:bg-indigo-600 transition-all duration-300"><Link href="/connect">Lets Connect</Link></button>
        </div>}

        </div>

    </nav>
  )
}
