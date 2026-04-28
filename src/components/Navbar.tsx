"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { personalInfo } from "@/data/about";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-slate-950/80 backdrop-blur-md border-b border-slate-900 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center max-w-6xl">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-lg font-bold tracking-tighter"
        >
          <span className="text-slate-100">{personalInfo.name.split(' ')[0][0]}.</span>
          <span className="text-indigo-400"> {personalInfo.name.split(' ').slice(1).join(' ').toUpperCase()}</span>
        </motion.div>
        <ul className="flex items-center gap-6 md:gap-10 text-xs md:text-sm font-medium text-slate-400">
          <li>
            <a href="#projects" className="hover:text-indigo-400 transition-colors uppercase tracking-widest">
              Projeler
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-indigo-400 transition-colors uppercase tracking-widest">
              Hikayem
            </a>
          </li>
          <li>
            <a href="#writing" className="hover:text-indigo-400 transition-colors uppercase tracking-widest">
              Yazılar
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
