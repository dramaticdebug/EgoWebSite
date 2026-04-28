"use client";

import { motion } from "framer-motion";
import { philosophy } from "@/data/about";

export default function Philosophy() {
  return (
    <section className="py-40 px-6 bg-slate-950 relative overflow-hidden">
      <div className="container mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <p className="text-3xl md:text-5xl font-light leading-tight tracking-tight text-slate-200 mb-8 italic">
            “{philosophy.quote}”
          </p>
          <div className="h-px w-20 bg-indigo-500/30 mx-auto mb-8" />
          <p className="text-slate-500 uppercase tracking-[0.4em] text-[10px] font-bold">
            {philosophy.subtext}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
