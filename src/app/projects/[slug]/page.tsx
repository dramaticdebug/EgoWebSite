import { projects } from '@/data/projects'
import { notFound } from 'next/navigation'
import { ArrowLeft, ExternalLink } from 'lucide-react'
import Link from 'next/link'

interface ProjectPageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = projects.find((p) => p.slug === slug)

  if (!project) notFound()

  return (
    <div className="py-40 px-6 container mx-auto max-w-5xl">
      <Link 
        href="/#projects" 
        className="inline-flex items-center gap-2 text-slate-500 hover:text-indigo-400 transition-colors mb-12 group"
      >
        <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        Geri Dön
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-16 items-start">
        <div>
          <div className="inline-block px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-indigo-400 text-[10px] font-bold uppercase tracking-widest mb-6">
            {project.tag}
          </div>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-8">
            {project.title}
          </h1>
          
          <div className="space-y-12">
            <section>
              <h2 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-4">Problem</h2>
              <p className="text-xl md:text-2xl text-slate-300 font-light leading-relaxed">
                {project.problem}
              </p>
            </section>

            <section>
              <h2 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-4">Çözüm</h2>
              <p className="text-lg text-slate-400 leading-relaxed">
                {project.solution}
              </p>
            </section>
          </div>
        </div>

        <div className="space-y-8 sticky top-32">
          <div className="p-8 rounded-3xl border border-white/5 bg-slate-900/40">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-6">Proje Detayları</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex justify-between py-2 border-b border-white/5">
                <span className="text-slate-500">Kategori</span>
                <span className="text-slate-300 font-medium">{project.category}</span>
              </li>
              <li className="flex justify-between py-2 border-b border-white/5">
                <span className="text-slate-500">Durum</span>
                <span className="text-emerald-400 font-medium">Yayında</span>
              </li>
            </ul>
            <button className="w-full mt-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold transition-all flex items-center justify-center gap-2">
              Siteyi Ziyaret Et
              <ExternalLink size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
