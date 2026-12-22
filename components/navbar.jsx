
"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { name: "About Me", href: "#about" },
  { name: "My Work", href: "#projects" },
  { name: "Contact Me", href: "#contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="fixed left-0 top-5 z-50 w-full px-4"
    >
      <nav className="relative mx-auto flex w-full max-w-3xl items-center justify-between rounded-full border border-[#D4AF37]/20 bg-[#D4AF37] px-5 py-3 shadow-[0_5px_30px_rgba(212,175,55,0.12)]">
        <Link
          href="/"
          className="text-xl font-black tracking-tighter text-blacktext-xl font-black tracking-tighter !text-black"
        >
          SS<span className="text-black">.</span>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="rounded-full px-5 py-2 text-sm font-semibold text-[#090909] transition-all duration-300 hover:bg-black/10"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <Link
          href="#contact"
          className="hidden rounded-full bg-[#090909] px-6 py-2.5 text-sm font-semibold text-[#D4AF37] transition-all duration-300 hover:bg-[#1C1C1C] md:block"
        >
          Hire Me
        </Link>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="text-[#090909] md:hidden"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute left-0 top-[calc(100%+12px)] flex w-full flex-col gap-2 rounded-2xl border border-[#D4AF37]/20 bg-[#151515] p-4 shadow-xl md:hidden"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-medium text-[#F5F5F5] transition hover:bg-[#D4AF37]/10 hover:text-[#D4AF37]"
              >
                {link.name}
              </Link>
            ))}

            <Link
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg bg-[#D4AF37] px-4 py-3 text-center text-sm font-bold text-[#090909]"
            >
              Hire Me
            </Link>
          </motion.div>
        )}
      </nav>
    </motion.header>
  );
}
