"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { allPosts } from "contentlayer/generated";
import { compareDesc, format, parseISO } from "date-fns";
import Link from "next/link";

const categoryColors: Record<string, string> = {
  "Fikir": "from-indigo-500/10",
  "Üretim": "from-purple-500/10",
  "Felsefe": "from-blue-500/10",
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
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

export default function WritingSection() {
  // Sort posts by date and take the latest 3
  const posts = allPosts
    .sort((a, b) => compareDesc(parseISO(a.date), parseISO(b.date)))
    .slice(0, 3);

  return (
    <section id="writing" className="py-40 px-6 bg-slate-950">
      <div className="container mx-auto max-w-5xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Yazılarım</h2>
            <p className="text-slate-400 font-light italic text-lg">“Yazarak düşünürüm. Bunlar zihnimin izleri.”</p>
          </motion.div>
          <Link href="/blog">
            <motion.button 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="group flex items-center gap-3 text-indigo-400 font-semibold hover:text-indigo-300 transition-all"
            >
              Tüm Arşiv
              <div className="w-8 h-8 rounded-full border border-indigo-500/30 flex items-center justify-center group-hover:bg-indigo-500 group-hover:text-white transition-all">
                <ArrowUpRight size={16} />
              </div>
            </motion.button>
          </Link>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 gap-6"
        >
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <motion.div
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.02,
                  transition: { duration: 0.3 }
                }}
                className="group relative block overflow-hidden rounded-[2.5rem] border border-white/5 bg-slate-900/10 hover:bg-slate-900/40 hover:border-white/10 transition-all duration-500 cursor-pointer"
              >
                {/* Background Glow Effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${categoryColors[post.category] || "from-slate-500/10"} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
                
                <div className="relative p-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
                  <div className="flex flex-col md:flex-row md:items-baseline gap-4 md:gap-16">
                    <span className="text-[10px] font-black uppercase tracking-[0.4em] text-indigo-400/40 group-hover:text-indigo-400/80 transition-colors duration-500">
                      {post.category}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-bold text-slate-200 group-hover:text-white group-hover:translate-x-2 transition-all duration-500 leading-tight">
                      {post.title}
                    </h3>
                  </div>
                  
                  <div className="flex items-center gap-10">
                    <span className="hidden md:block text-xs font-mono text-slate-700 tracking-tighter">
                      {format(parseISO(post.date), "yyyy")}
                    </span>
                    <motion.div 
                      whileHover={{ rotate: 45, scale: 1.1 }}
                      className="w-14 h-14 rounded-full border border-white/5 bg-slate-950 flex items-center justify-center group-hover:bg-indigo-600 group-hover:border-indigo-600 group-hover:shadow-[0_0_20px_rgba(79,70,229,0.4)] transition-all duration-500"
                    >
                      <ArrowUpRight size={22} className="text-slate-600 group-hover:text-white transition-colors" />
                    </motion.div>
                  </div>
                </div>

                {/* Bottom Subtle Divider */}
                <div className="absolute bottom-0 left-10 right-10 h-px bg-white/5" />
              </motion.div>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
