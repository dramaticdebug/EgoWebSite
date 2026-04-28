"use client";

import { motion } from "framer-motion";
import { Mail, ExternalLink, Link as LinkIcon, Globe, ArrowRight } from "lucide-react";
import { personalInfo } from "@/data/about";

export function CallToAction() {
  return (
    <section id="contact" className="py-64 px-6 bg-slate-950 relative overflow-hidden">
      {/* Background Focus Glow */}
      <div
        className="absolute inset-0 -z-10 opacity-30 pointer-events-none"
        style={{
          background: "radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.15), transparent 60%)"
        }}
      />

      <div className="container mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="space-y-12"
        >
          <div className="space-y-6">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter">
              Bir fikrin mi var?
            </h2>
            <p className="text-3xl md:text-5xl font-light italic bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-500 pb-2">
              Gel birlikte hayata geçirelim.
            </p>
            <p className="text-sm md:text-base text-slate-500 font-light max-w-lg mx-auto opacity-80 leading-relaxed">
              “İyi fikirler tek başına yeterli değildir. Doğru şekilde inşa edilmelidir.”
            </p>
          </div>

          <div className="flex flex-col items-center gap-6">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              href={`https://wa.me/${personalInfo.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group px-12 py-5 bg-gradient-to-r from-indigo-600 to-indigo-500 text-white rounded-3xl font-bold text-lg shadow-[0_0_30px_rgba(79,70,229,0.3)] hover:shadow-[0_0_40px_rgba(79,70,229,0.5)] transition-all flex items-center gap-3"
            >
              İletişime Geç
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-600 font-bold">
              Genelde 24 saat içinde dönüş yaparım.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="py-20 px-6 bg-slate-950 border-t border-white/5">
      <div className="container mx-auto max-w-6xl flex flex-col items-center gap-12">
        <div className="flex items-center gap-10">
          <motion.a
            whileHover={{ scale: 1.2, color: "#818cf8" }}
            href="mailto:sair.muzeyyen@gmail.com"
            className="text-slate-600 transition-all hover:drop-shadow-[0_0_8px_rgba(129,140,248,0.5)]"
            aria-label="Email"
          >
            <Mail size={22} />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.2, color: "#818cf8" }}
            href="https://dramaticdebug.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-600 transition-all hover:drop-shadow-[0_0_8px_rgba(129,140,248,0.5)]"
            aria-label="GitHub"
          >
            <ExternalLink size={22} />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.2, color: "#818cf8" }}
            href="https://www.linkedin.com/in/okan-cevahir-b20b93248/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-600 transition-all hover:drop-shadow-[0_0_8px_rgba(129,140,248,0.5)]"
            aria-label="LinkedIn"
          >
            <LinkIcon size={22} />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.2, color: "#818cf8" }}
            href="https://www.instagram.com/okancevahir_61/?hl=tr"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-600 transition-all hover:drop-shadow-[0_0_8px_rgba(129,140,248,0.5)]"
            aria-label="Instagram"
          >
            <Globe size={22} />
          </motion.a>
        </div>

        <div className="h-px w-20 bg-slate-900" />

        <div className="text-slate-700 text-[10px] font-black uppercase tracking-[0.4em]" suppressHydrationWarning>
          © {new Date().getFullYear()} {personalInfo.name.toUpperCase()} • {personalInfo.role.toUpperCase()}
        </div>
      </div>
    </footer>
  );
}
