"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { currentStatus } from "@/data/status";
import { personalInfo } from "@/data/about";

export default function Hero() {
  const activeStatus = currentStatus[0] || "İnşa ediyorum 🚧";

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden pt-20 bg-slate-950">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[150%] opacity-40 pointer-events-none"
          style={{
            background: "radial-gradient(circle at 50% 30%, rgba(99, 102, 241, 0.15), transparent 60%)"
          }}
        />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/5 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 blur-[120px] rounded-full animate-pulse delay-700" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="max-w-4xl relative z-10"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="inline-flex items-center px-4 py-2 rounded-full bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 text-slate-400 text-xs font-medium mb-10 shadow-sm"
        >
          <span className="relative flex h-2 w-2 mr-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          Şu anda: <span className="text-slate-200 ml-1 font-semibold">{activeStatus.replace("🚧", "").trim()}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col items-center mb-6"
        >
          <span className="text-slate-100 text-sm font-bold uppercase tracking-[0.4em]">
            {personalInfo.name}
          </span>
          <span className="text-slate-500 text-[10px] font-medium uppercase tracking-[0.2em] mt-1 opacity-70">
            (aka {personalInfo.nickname})
          </span>
        </motion.div>

        <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-10 leading-[1.1] text-slate-100">
          Yazıyorum. <br />
          Kodluyorum. <br />
          <span className="relative inline-block">
            <span className="relative z-10 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-500">
              İnşa ediyorum.
            </span>
            <span className="absolute inset-0 bg-indigo-500/20 blur-2xl -z-10 rounded-full" />
          </span>
        </h1>

        <p className="text-lg md:text-xl text-slate-400 mb-14 max-w-2xl mx-auto leading-relaxed font-light">
          {personalInfo.description}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <motion.a
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.98 }}
            href="#projects"
            className="px-10 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-semibold shadow-xl shadow-indigo-500/25 transition-all flex items-center gap-3 group relative overflow-hidden"
          >
            <span className="relative z-10">Projeleri Gör</span>
            <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.02, backgroundColor: "rgba(30, 41, 59, 0.8)" }}
            whileTap={{ scale: 0.98 }}
            href={`https://wa.me/${personalInfo.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 bg-slate-900/50 text-slate-200 border-2 border-slate-800 rounded-2xl font-semibold hover:border-slate-700 transition-all"
          >
            İletişime Geç
          </motion.a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer group"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: "smooth" })}
      >
        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 group-hover:text-indigo-400 transition-colors">
          ↓ keşfet
        </span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-slate-500 to-transparent"
        />
      </motion.div>
    </section>
  );
}
