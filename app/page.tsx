import AboutAndSkills from "@/components/AboutAndSkills";
import Experience from "@/components/Experience";
import FeaturedProject from "@/components/FeaturedProject";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Stats from "@/components/Stats";
import Link from "next/link";
import { FaArrowRightLong } from "react-icons/fa6";

import { MdAlternateEmail } from "react-icons/md";

export default function Home() {
  return (
      <div className="px-4 md:px-8 py-4">
        <div className="mt-8 md:mt-12">
          <Hero />
          <AboutAndSkills />
          <FeaturedProject />
          <Experience />
          <Stats />

     <div
  className="
  mt-10
  w-full
  rounded-2xl
  bg-indigo-100
  border border-indigo-200
  p-6
  md:p-8
  flex
  flex-col
  md:flex-row
  items-center
  justify-between
  gap-6
  "
>
  <div className="flex items-start gap-4">
    <div
      className="
      bg-indigo-500
      rounded-full
      p-4
      flex
      items-center
      justify-center
      "
    >
      <MdAlternateEmail
        color="white"
        size={28}
      />
    </div>

    <div>
      <h2 className="text-xl font-semibold">
        Let&apos;s Work Together
      </h2>

      <p className="text-black/70 mt-1 max-w-xl">
        Have a project in mind? I&apos;m always open to discussing
        new opportunities, collaborations and interesting ideas.
      </p>
    </div>
  </div>
  <Link href="/connect">
  <button
    className="
    bg-black
    text-white
    px-5
    py-3
    rounded-xl
    font-medium
    hover:bg-indigo-600
    transition-all
    duration-300
    whitespace-nowrap
    flex
    flex-row
    items-center
    gap-2
    cursor-pointer
    "
  >
  
    Contact Me <FaArrowRightLong />
  </button>
    </Link>
</div>

        </div>


      </div>
  );
}
