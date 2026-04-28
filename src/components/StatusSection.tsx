"use client";

import { motion } from "framer-motion";
import { currentStatus } from "@/data/status";

export default function StatusSection() {
  return (
    <section className="py-32 px-6 bg-slate-950">
      <div className="container mx-auto max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-12 md:gap-24 items-start"
        >
          <div>
            <h2 className="text-[10px] font-black uppercase tracking-[0.5em] text-indigo-400/80 mb-4">
              Şu anda ne yapıyorum?
            </h2>
            <div className="h-px w-12 bg-indigo-500/20" />
          </div>

          <div className="space-y-10">
            {currentStatus.map((focus, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + 0.3, duration: 0.6 }}
                whileHover={{ x: 10, filter: "brightness(1.2)" }}
                className="flex items-center gap-6 group cursor-default"
              >
                <div className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400/40 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]"></span>
                </div>
                <p className="text-xl md:text-2xl font-light text-slate-300 group-hover:text-white transition-colors duration-300">
                  {focus}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
        
        <div className="mt-32 h-px w-full bg-white/5" />
      </div>
    </section>
  );
}
