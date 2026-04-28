import { allPosts } from 'contentlayer/generated'
import { compareDesc, format, parseISO } from 'date-fns'
import Link from 'next/link'

export default function BlogPage() {
  const posts = allPosts.sort((a, b) => compareDesc(parseISO(a.date), parseISO(b.date)))

  return (
    <div className="py-40 px-6 container mx-auto max-w-4xl">
      <h1 className="text-5xl font-bold mb-16 tracking-tighter">Tüm Yazılar</h1>
      <div className="grid grid-cols-1 gap-8">
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`}>
            <div className="group p-8 rounded-3xl border border-white/5 bg-slate-900/20 hover:bg-slate-900/40 hover:border-indigo-500/20 transition-all">
              <div className="flex justify-between items-center mb-4">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400/60">
                  {post.category}
                </span>
                <span className="text-xs font-mono text-slate-700">
                  {format(parseISO(post.date), "dd MMM yyyy")}
                </span>
              </div>
              <h2 className="text-2xl font-bold text-slate-200 group-hover:text-white transition-colors">
                {post.title}
              </h2>
            </div>
          </Link>
        ))}
      </div>
      {posts.length === 0 && (
        <p className="text-slate-500">Henüz yazı bulunamadı.</p>
      )}
    </div>
  )
}
