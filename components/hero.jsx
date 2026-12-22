
"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#090909] px-6 pb-16 pt-32 text-[#F5F5F5]"
    >
      <div className="pointer-events-none absolute right-[-100px] top-1/4 h-[400px] w-[400px] rounded-full bg-[#D4AF37]/[0.07] blur-[120px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >

          <p className="mb-4 text-2xl font-medium text-[#A3A3A3] sm:text-2xl">
            Hey there, I'm
          </p>

          <h1 className="name-font font-extrabold text-7xl leading-[0.95] sm:text-8xl lg:text-9xl">
            SANTOSH
            <span className="mt-2 block text-[#D4AF37]">
              SHRESTHA.
            </span>
          </h1>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="#projects"
              className="group inline-flex items-center gap-3 rounded-full bg-[#D4AF37] px-7 py-4 text-sm font-bold !text-black transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(212,175,55,0.2)]"
            >
              Explore My Work
            </Link>

            <Link
              href="#contact"
              className="rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-[#F5F5F5] transition-all duration-300 hover:border-[#D4AF37] hover:text-[#D4AF37]"
            >
              Let's Talk
            </Link>
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-7 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[#737373] transition hover:text-[#D4AF37]"
      >
        <span className="text-[10px] tracking-[0.3em]">
          SCROLL TO EXPLORE
        </span>
        <ArrowDown size={17} className="animate-bounce" />
      </a>
    </section>
  );
}
