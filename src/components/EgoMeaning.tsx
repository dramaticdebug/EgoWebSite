"use client";

import { motion } from "framer-motion";
import { egoMeaning } from "@/data/about";

export default function EgoMeaning() {
  return (
    <section className="py-32 px-6 bg-slate-950">
      <div className="container mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto"
        >
          <div className="w-12 h-px bg-slate-800 mx-auto mb-12" />
          <p className="text-slate-500 text-sm font-light leading-relaxed italic mb-8">
            “{egoMeaning.quote}”
          </p>
          <div className="text-[10px] font-black uppercase tracking-[0.6em] text-slate-700">
            {egoMeaning.footer}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
