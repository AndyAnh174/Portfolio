import { Metadata } from 'next'
import { BlogGrid } from '@/components/blog/grid'
import { BlogHero } from '@/components/blog/hero'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'
import { Breadcrumb } from '@/components/seo/breadcrumb'

export const metadata: Metadata = generateSEOMetadata({
  title: 'Blog',
  description: 'Read my latest thoughts on web development, programming tutorials, technology insights, and software engineering best practices. Stay updated with the latest trends in React, Next.js, and modern web development.',
  keywords: ['blog', 'web development', 'programming', 'tutorials', 'react', 'nextjs', 'javascript', 'typescript'],
  url: '/blog',
})

export default function BlogPage() {
  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Breadcrumb />
      </div>
      <BlogHero />
      <BlogGrid />
    </div>
  )
}