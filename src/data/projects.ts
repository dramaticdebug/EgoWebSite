export interface Project {
  slug: string;
  title: string;
  tag: string;
  problem: string;
  solution: string;
  impact: string;
  color: string;
  category: string;
}

export const projects: Project[] = [
  {
    slug: "konbin",
    title: "Konbin",
    tag: "AI / Fashion",
    category: "AI & Tasarım",
    problem: "İnsanlar her gün 'ne giyeceğim?' kararında zaman kaybeder.",
    solution: "Konbin, gardırobunu analiz ederek en iyi kombinleri saniyeler içinde önerir.",
    impact: "Saniyeler içinde mükemmel kombin.",
    color: "from-indigo-500/20 to-purple-500/20",
  },
  {
    slug: "misha",
    title: "Misha",
    tag: "Social Impact",
    category: "Sosyal Sorumluluk",
    problem: "Sahiplenilmeyi bekleyen binlerce hayvan doğru yuva ile buluşamıyor.",
    solution: "Misha, barınaklar ve pati dostu insanlar arasında şeffaf bir köprü kurar.",
    impact: "Daha fazla pati, mutlu bir yuva.",
    color: "from-blue-500/20 to-emerald-500/20",
  },
  {
    slug: "arthink",
    title: "Arthink",
    tag: "Productivity",
    category: "Verimlilik",
    problem: "Dijital araçlar yazma sürecini kolaylaştırmak yerine dikkati dağıtıyor.",
    solution: "Arthink, sadece düşüncelere odaklanan minimalist bir yazma alanı sunar.",
    impact: "Derin odak, kesintisiz üretim.",
    color: "from-orange-500/20 to-rose-500/20",
  },
];
