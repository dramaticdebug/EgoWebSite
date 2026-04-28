"use client";

import { motion } from "framer-motion";
import { Code2, PenLine, Hammer } from "lucide-react";
import { identityCards } from "@/data/about";

const icons = [Code2, PenLine, Hammer];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0
  },
};

export default function Identity() {
  return (
    <section className="py-32 px-6 bg-slate-950">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {identityCards.map((role, index) => {
            const Icon = icons[index];
            return (
              <motion.div
                key={role.title}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.05,
                  transition: { duration: 0.3 }
                }}
                className={`group relative p-10 rounded-[2rem] border border-white/5 bg-gradient-to-br ${role.color} hover:border-white/10 transition-all duration-500 hover:shadow-2xl ${role.glowColor}`}
              >
                {/* Background Glow */}
                <div className="absolute inset-0 bg-indigo-500/0 group-hover:bg-indigo-500/5 rounded-[2rem] transition-colors duration-500" />
                
                <div className="relative z-10">
                  <div className={`w-14 h-14 rounded-2xl bg-slate-900 border border-white/5 flex items-center justify-center mb-8 shadow-inner group-hover:scale-110 transition-transform duration-500`}>
                    <Icon className={`${role.iconColor} drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]`} size={28} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-100 mb-4 tracking-tight">{role.title}</h3>
                  <p className="text-slate-400 font-light leading-relaxed">
                    {role.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
