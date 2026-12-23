
"use client";

import { motion } from "motion/react";
import Link from "next/link";
import Image from "next/image";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const textVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#04131c]/70 px-6 pb-20 pt-32 text-[#F5F5F5]"
    >
      <div className="pointer-events-none absolute -right-40 top-20 h-[550px] w-[550px] rounded-full bg-[#D4AF37]/[0.06] blur-[150px]" />

      <div className="relative mx-auto flex min-h-[calc(100vh-12rem)] w-full max-w-7xl flex-col justify-between">

        <div className="grid flex-1 items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="relative z-10"
          >
            <motion.p
              variants={textVariants}
              className="mb-6 text-sm font-medium tracking-[0.2em] text-[#D4AF37]"
            >
              HELLO, I'M
            </motion.p>

            <motion.h1
              variants={textVariants}
              className="name-font text-[clamp(5rem,12vw,10.5rem)] leading-[0.78] tracking-wide"
            >
              SANTOSH
              <span className="mt-5 block text-[#D4AF37]">
                SHRESTHA<span className="text-[#F5F5F5]">.</span>
              </span>
            </motion.h1>

            <motion.div
              variants={textVariants}
              className="mt-10 flex flex-wrap gap-4"
            >
              <Link
                href="#projects"
                className="group inline-flex items-center gap-8 bg-[#D4AF37] px-7 py-4 text-xs font-bold uppercase tracking-wider !text-black transition-all duration-300 hover:-translate-y-1 hover:bg-[#F5F5F5] hover:shadow-[0_10px_30px_rgba(212,175,55,0.15)]"
              >
                Explore My Work
              </Link>

              <Link
                href="#contact"
                className="inline-flex items-center gap-3 border border-white/20 px-7 py-4 text-xs font-semibold uppercase tracking-wider text-[#F5F5F5] transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                Let's Talk
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              x: 60,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              x: 0,
              scale: 1,
            }}
            transition={{
              duration: 1.1,
              delay: 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mx-auto w-full max-w-[430px] lg:ml-auto"
          >
            <motion.div
              initial={{ opacity: 0, x: 15, y: -15 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="absolute -right-4 -top-4 h-full w-full border border-[#D4AF37]/40"
            />

            <div className="relative aspect-[4/5] overflow-hidden bg-[#1C1C1C]">
              <Image
                src="/images/santosh.png"
                alt="Santosh Shrestha"
                fill
                priority
                sizes="(max-width: 768px) 85vw, 430px"
                className="object-cover object-center transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5">
                <p className="text-[10px] tracking-[0.3em] text-white/70">
                  FULL-STACK DEVELOPER
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="mt-16 flex items-center justify-between border-t border-white/10 pt-5"
        >
          
          <Link
            href="#about"
            className="group flex items-center gap-3 text-[10px] tracking-[0.2em] text-[#A3A3A3] transition-colors hover:text-[#D4AF37]"
          >
            SCROLL TO EXPLORE
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <ArrowDown size={15} />
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
