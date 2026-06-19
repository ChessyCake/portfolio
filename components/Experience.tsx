"use client"
import Image from "next/image";
import imdone from "@/assets/meme.webp";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useState } from "react";
import Link from "next/link";


export default function Experience() {

      const [show, setShow] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const x = useSpring(mouseX, {
    stiffness: 250,
    damping: 20,
  });

  const y = useSpring(mouseY, {
    stiffness: 250,
    damping: 20,
  });

  const handleMouseMove = (
    e: React.MouseEvent<HTMLDivElement>
  ) => {
    const rect = e.currentTarget.getBoundingClientRect();

    mouseX.set(e.clientX - rect.left + 20);
    mouseY.set(e.clientY - rect.top - 20);
  };

    
  return (
       <div
      className="relative"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onMouseMove={handleMouseMove}
    >
      {show && (
        <motion.div
          style={{
            x,
            y,
          }}
          className="
            absolute
            pointer-events-none
            text-4xl
            z-50
          "
        >
          <div className="flex flex-col items-center">
  <span className="text-4xl">😭🙏</span>
  <span className="text-xl font-semibold whitespace-nowrap">
    hire me pls!
  </span>
</div>
        </motion.div>
      )}
    <section className="py-8">
      <h1 className="text-lg text-indigo-700 font-semibold flex flex-col">
        Experience
        <span className="w-8 border border-indigo-700"></span>
      </h1>

      <div className="mt-6 border border-black/10 rounded-2xl p-6">
        <div className="flex flex-col md:flex-row items-center gap-8 justify-center">

    
          <div className="flex-shrink-0">
            <Image
              src={imdone}
              alt="Still learning"
              className="w-[220px] rounded-xl"
            />
          </div>


          <div>
            <span className="text-indigo-600 font-medium">
              Status Update
            </span>

            <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-3">
              Still Learning :)
            </h2>

            <p className="text-black/70 leading-7 max-w-xl">
              No internships yet, but I&apos;m actively building projects,
              learning DevOps, contributing to open source and preparing
              for opportunities. Hopefully this section won&apos;t stay empty
              for long.
            </p>

            <div className="mt-6 flex gap-3 flex-wrap">
              <span className="border rounded-full px-3 py-1 text-sm">
                Open Source
              </span>

              <span className="border rounded-full px-3 py-1 text-sm">
                DevOps
              </span>

              <span className="border rounded-full px-3 py-1 text-sm">
                Full Stack
              </span>
            </div>

            <button
              className="
                mt-6
                bg-black
                text-white
                px-5
                py-2
                rounded-lg
                hover:bg-indigo-600 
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