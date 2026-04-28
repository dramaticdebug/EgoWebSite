"use client";

import { motion } from "framer-motion";
import { manifesto } from "@/data/about";

export default function Manifesto() {
  return (
    <section className="py-40 px-6 bg-slate-950">
      <div className="container mx-auto max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-black uppercase tracking-[0.6em] text-indigo-500/60 mb-8">
              Manifesto
            </h2>
            <h3 className="text-4xl md:text-6xl font-bold tracking-tighter leading-none text-slate-100">
              Nasıl <br />üretiyorum?
            </h3>
          </motion.div>

          <div className="space-y-12">
            {manifesto.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="flex items-baseline gap-6 group"
              >
                <span className="text-xs font-mono text-indigo-500/40 group-hover:text-indigo-400 transition-colors">
                  0{index + 1}
                </span>
                <p className="text-2xl md:text-3xl font-bold text-slate-400 group-hover:text-slate-100 transition-all duration-300 tracking-tight">
                  {item}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
