import Image from "next/image";
import {
  Camera,
  Guitar,
  Laptop,
  Star,
  Gamepad2,
} from "lucide-react";

import clouds from "@/assets/photography.jpg"
import sample from "@/assets/sample.jpg"
import somple from "@/assets/somple.jpg"
import sampol from "@/assets/sampol.jpg"

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="max-w-6xl mx-auto px-6 py-24">

        <div className="mb-20">
          <div className="w-16 h-[2px] bg-[#5B5AE6] mb-6" />

          <p className="uppercase tracking-[0.2em] text-sm font-medium text-[#5B5AE6]">
            About Me
          </p>

          <h1 className="mt-4 text-6xl md:text-8xl font-bold tracking-tight leading-none">
            More than
            <br />
            just code.
          </h1>
        </div>


        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <Image
              src={clouds}
              alt="Harsh Raj Minj"
              width={700}
              height={700}
              className="rounded-3xl object-cover"
            />
          </div>

          <div>
            <h2 className="text-4xl font-bold">
              Hi, I&apos;m Harsh 👋
            </h2>

            <p className="mt-6 text-lg text-neutral-600 leading-8">
              I&apos;m a Computer Science student at BIT Mesra
              who enjoys building software, learning systems,
              and understanding how things work under the hood.
            </p>

            <p className="mt-4 text-lg text-neutral-600 leading-8">
              Most days you&apos;ll find me writing code,
              exploring Linux, learning Go, solving
              competitive programming problems,
              or building projects that teach me
              something new.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              {[
                "Golang",
                "DevOps",
                "Linux",
                "Open Source",
                "System Design",
                "Backend",
              ].map((item) => (
                <span
                  key={item}
                  className="px-4 py-2 border rounded-full text-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>


        <section className="mt-32">
  <h2 className="text-4xl font-bold mb-4">
    Currently On My Desk
  </h2>

  <p className="text-neutral-600 mb-12 max-w-2xl">
    Things I&apos;m actively learning, building, or obsessing over.
  </p>

  <div className="grid md:grid-cols-2 gap-6">
    {[
      {
        title: "Linux",
        desc: "Trying to become comfortable living inside the terminal and understanding systems deeply.",
      },
      {
        title: "DevOps",
        desc: "Docker, deployment, networking and learning how production systems work.",
      },
      {
        title: "Open Source",
        desc: "Preparing for serious contributions, LFX and collaborating with developers worldwide.",
      },
      {
        title: "CF Live",
        desc: "Improving architecture, performance and exploring real-time systems.",
      },
    ].map((item) => (
      <div
        key={item.title}
        className="group border rounded-3xl p-8 hover:border-[#5B5AE6] hover:-translate-y-1 transition-all"
      >
        <p className="text-[#5B5AE6] text-xs tracking-widest uppercase">
          Currently
        </p>

        <h3 className="text-2xl font-bold mt-3">
          {item.title}
        </h3>

        <p className="mt-4 text-neutral-600 leading-7">
          {item.desc}
        </p>
      </div>
    ))}
  </div>
</section>



        <section className="mt-32">
  <h2 className="text-4xl font-bold mb-4">
    Outside of Tech
  </h2>

  <p className="text-neutral-600 mb-12 max-w-2xl">
    Things I enjoy when I&apos;m not staring at a terminal window.
  </p>

  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
    <div className="border rounded-3xl p-8 hover:border-[#5B5AE6] transition-colors">
      <Camera className="h-8 w-8 text-[#5B5AE6]" />

      <h3 className="mt-4 font-bold text-xl">
        Photography
      </h3>

      <p className="mt-3 text-neutral-600">
        Mostly random skies, campus moments, roads and things that look cool.
      </p>
    </div>

    <div className="border rounded-3xl p-8 hover:border-[#5B5AE6] transition-colors">
      <Guitar className="h-8 w-8 text-[#5B5AE6]" />

      <h3 className="mt-4 font-bold text-xl">
        Guitar
      </h3>

      <p className="mt-3 text-neutral-600">
        Still learning. Still terrible. Still having fun.
      </p>
    </div>

    <div className="border rounded-3xl p-8 hover:border-[#5B5AE6] transition-colors">
      <Gamepad2 className="h-8 w-8 text-[#5B5AE6]" />

      <h3 className="mt-4 font-bold text-xl">
        Gaming
      </h3>

      <p className="mt-3 text-neutral-600">
        Mostly Forza Horizon, Call of Duty and whatever looks fun after a coding session.
      </p>
    </div>

    <div className="border rounded-3xl p-8 hover:border-[#5B5AE6] transition-colors">
      <Laptop className="h-8 w-8 text-[#5B5AE6]" />

      <h3 className="mt-4 font-bold text-xl">
        Building Stuff
      </h3>

      <p className="mt-3 text-neutral-600">
        Weird side projects are where most of my learning happens.
      </p>
    </div>
  </div>
</section>

<section className="mt-32">
  <h2 className="text-4xl font-bold mb-4">
    Through My Lens
  </h2>

  <p className="text-neutral-600 mb-12">
    A few moments I&apos;ve captured along the way. There are alot but can&apos;t share all :(
  </p>

  <div className="grid md:grid-cols-3 gap-6">
    <Image
      src={sample}
      alt=""
      className="rounded-3xl h-72 object-cover"
    />

    <Image
      src={sampol}
      alt=""
      className="rounded-3xl h-72 object-cover"
    />

    <Image
      src={somple}
      alt=""
      className="rounded-3xl h-72 object-cover"
    />
  </div>
</section>
      

 

    
<section className="mt-32">
  <div className="border rounded-3xl p-10 bg-neutral-50">
    <p className="text-[#5B5AE6] font-medium tracking-widest text-sm">
      STATUS.LOG
    </p>

    <div className="mt-8 space-y-4 font-mono text-sm">
      <p>📍 BIT Mesra, Ranchi</p>
      <p>⚙️ Building projects and learning Go</p>
      <p>🐧 Slowly becoming a Linux user</p>
      <p>📚 Reading docs more than textbooks</p>
      <p>🚀 Preparing for Open Source and LFX</p>
      <p>☕ Probably debugging something right now</p>
    </div>
  </div>
</section>

      
        <section className="mt-32">
  <h2 className="text-4xl font-bold mb-12">
    Random Facts
  </h2>

  <div className="grid md:grid-cols-2 gap-6">
    {[
      {
        title: "Current Obsession",
        value: "Linux, terminals and self-hosting everything.",
      },
      {
        title: "Favorite Language",
        value: "Go (currently winning the battle).",
      },
      {
        title: "Competitive Programming",
        value: "Grinding Codeforces one WA at a time.",
      },
      {
        title: "Can Spend Hours Talking About",
        value: "System design and how software works internally.",
      },
      {
        title: "Dream Build",
        value: "A product used by millions of people.",
      },
      {
        title: "Current Goal",
        value: "Become a strong engineer through projects and open source.",
      },
    ].map((fact) => (
      <div
        key={fact.title}
        className="border rounded-3xl p-8 hover:border-[#5B5AE6] transition-colors"
      >
        <Star className="text-[#5B5AE6]" />

        <h3 className="font-bold mt-4">
          {fact.title}
        </h3>

        <p className="text-neutral-600 mt-2 leading-7">
          {fact.value}
        </p>
      </div>
    ))}
  </div>
</section>
      </section>
    </main>
  );
}