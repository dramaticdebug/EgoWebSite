"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-gray-50 dark:bg-gray-900/50">
      <div className="container mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-white dark:bg-gray-950 rounded-[2.5rem] p-12 md:p-20 border border-gray-100 dark:border-gray-800 shadow-xl shadow-gray-200/50 dark:shadow-none"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Hakkımda</h2>
          <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 leading-relaxed mb-10">
            "Sadece kod yazmıyorum, problem çözüyorum. Anlamlı ürünler inşa etmek için yazılım mühendisliğini, yazarlığı ve girişimciliği birleştiriyorum."
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 border-2 border-indigo-600 text-indigo-600 dark:border-indigo-400 dark:text-indigo-400 rounded-2xl font-semibold hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-400 dark:hover:text-gray-950 transition-all"
          >
            Devamını Oku
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
