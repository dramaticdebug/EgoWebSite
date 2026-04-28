"use client";
import { use } from 'react'
import { allPosts } from 'contentlayer/generated'
import { format, parseISO } from 'date-fns'
import { notFound } from 'next/navigation'
import { useMDXComponent } from 'next-contentlayer/hooks'

interface PostPageProps {
  params: Promise<{
    slug: string
  }>
}

export default function PostPage({ params }: PostPageProps) {
  const { slug } = use(params)
  const post = allPosts.find((p) => p.slug === slug)

  if (!post) notFound()

  return (
    <article className="py-40 px-6 container mx-auto max-w-3xl">
      <div className="mb-12 text-center">
        <span className="text-xs font-black uppercase tracking-[0.4em] text-indigo-400 mb-4 block">
          {post.category}
        </span>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-6">
          {post.title}
        </h1>
        <time className="text-sm font-mono text-slate-500">
          {format(parseISO(post.date), "dd MMMM yyyy")}
        </time>
      </div>
      
      <div className="prose prose-invert prose-indigo max-w-none">
        <Mdx code={post.body.code} />
      </div>
    </article>
  )
}

function Mdx({ code }: { code: string }) {
  const Component = useMDXComponent(code)
  return <Component />
}
