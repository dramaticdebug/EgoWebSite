"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Heart, Type } from "lucide-react";
import Link from "next/link";
import { projects } from "@/data/projects";

function KonbinMockup() {
  return (
    <div className="relative w-full h-full p-6 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Günün Kombini</div>
        <div className="w-8 h-8 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center">
          <Sparkles size={12} className="text-indigo-400" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 flex-grow">
        <div className="bg-slate-800/50 rounded-2xl border border-white/5 flex items-center justify-center">
          <div className="w-12 h-16 bg-indigo-400/20 rounded-lg animate-pulse" />
        </div>
        <div className="bg-slate-800/50 rounded-2xl border border-white/5 flex items-center justify-center">
          <div className="w-12 h-16 bg-purple-400/20 rounded-lg animate-pulse delay-75" />
        </div>
      </div>
      <div className="h-12 bg-indigo-600/20 border border-indigo-500/30 rounded-xl flex items-center justify-center text-[10px] font-bold text-indigo-300">
        Kombini Onayla
      </div>
    </div>
  );
}

function MishaMockup() {
  return (
    <div className="relative w-full h-full p-6 flex flex-col gap-4">
      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Yeni Dostlar</div>
      <div className="space-y-3">
        {[1, 2].map((i) => (
          <div key={i} className="flex items-center gap-3 p-3 bg-slate-800/30 rounded-2xl border border-white/5">
            <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-500/30" />
            <div className="flex-grow space-y-1.5">
              <div className="h-2 w-16 bg-slate-700 rounded-full" />
              <div className="h-1.5 w-24 bg-slate-800 rounded-full" />
            </div>
            <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center">
              <Heart size={10} className="text-emerald-400" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ArthinkMockup() {
  return (
    <div className="relative w-full h-full p-6 flex flex-col gap-4">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-2 h-2 rounded-full bg-orange-500" />
        <div className="h-2 w-32 bg-slate-800 rounded-full" />
      </div>
      <div className="space-y-3">
        <div className="h-2 w-full bg-slate-800/50 rounded-full" />
        <div className="h-2 w-full bg-slate-800/50 rounded-full" />
        <div className="h-2 w-4/5 bg-slate-800/50 rounded-full" />
        <div className="h-2 w-full bg-slate-800/50 rounded-full" />
        <div className="flex items-center gap-1">
          <div className="h-2 w-2/3 bg-slate-800/50 rounded-full" />
          <motion.div 
            animate={{ opacity: [0, 1, 0] }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="w-0.5 h-3 bg-orange-400" 
          />
        </div>
      </div>
    </div>
  );
}

const mockups: Record<string, React.ReactNode> = {
  konbin: <KonbinMockup />,
  misha: <MishaMockup />,
  arthink: <ArthinkMockup />,
};

const icons: Record<string, React.ReactNode> = {
  konbin: <Sparkles className="text-indigo-400" size={24} />,
  misha: <Heart className="text-emerald-400" size={24} />,
  arthink: <Type className="text-orange-400" size={24} />,
};

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-40 px-6 bg-slate-950">
      <div className="container mx-auto max-w-6xl">
        <div className="mb-32">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Seçili Projeler</h2>
          <p className="text-slate-400 max-w-lg font-light leading-relaxed">
            Sadece teknoloji değil, bir hikayesi ve gerçek dünyada karşılığı olan ürünler.
          </p>
        </div>

        <div className="space-y-64">
          {projects.map((project, index) => (
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className={`grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-32 items-center ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className={index % 2 === 1 ? "md:order-2" : ""}>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-indigo-400 text-[10px] font-bold uppercase tracking-widest mb-8">
                  {icons[project.slug]}
                  {project.tag}
                </div>
                <h3 className="text-4xl md:text-6xl font-bold mb-10 tracking-tight text-slate-100">{project.title}</h3>
                
                <div className="space-y-10">
                  <div>
                    <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] mb-3">Problem</h4>
                    <p className="text-xl md:text-2xl text-slate-300 font-light leading-relaxed">“{project.problem}”</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black text-slate-600 uppercase tracking-[0.3em] mb-3">Çözüm</h4>
                    <p className="text-lg text-slate-400 leading-relaxed">{project.solution}</p>
                  </div>
                  <div className="pt-6">
                    <Link href={`/projects/${project.slug}`}>
                      <motion.div 
                        whileHover={{ scale: 1.05 }}
                        className="group px-8 py-4 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-2xl text-sm font-semibold transition-all flex items-center gap-3 shadow-xl hover:shadow-indigo-500/10 w-fit"
                      >
                        Detayları İncele
                        <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-300" />
                      </motion.div>
                    </Link>
                  </div>
                </div>
              </div>
              
              <motion.div 
                whileHover={{ scale: 1.05 }}
                className={`relative aspect-[4/3] md:aspect-square rounded-[3rem] bg-gradient-to-br ${project.color} border border-white/10 overflow-hidden group shadow-2xl shadow-black/50 backdrop-blur-sm ${
                  index % 2 === 1 ? "md:order-1" : ""
                }`}
              >
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
                <div className="absolute inset-0 shadow-[inner_0_0_60px_rgba(0,0,0,0.5)]" />
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-full max-w-[280px] bg-slate-950/60 backdrop-blur-xl rounded-[2.5rem] border border-white/10 shadow-2xl overflow-hidden transform group-hover:rotate-2 transition-transform duration-700">
                    {mockups[project.slug] || <div className="p-20 text-center text-slate-500 italic">Preview</div>}
                  </div>
                </div>

                <div className="absolute bottom-10 left-10 right-10 p-6 bg-slate-950/80 backdrop-blur-md rounded-2xl border border-white/5 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  <p className="text-xs italic text-indigo-300 font-medium">“{project.impact}”</p>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
