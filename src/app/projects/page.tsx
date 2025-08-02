import { Metadata } from 'next'
import { ProjectsGrid } from '@/components/projects/grid'
import { ProjectsHero } from '@/components/projects/hero'

import { generateMetadata as generateSEOMetadata } from '@/lib/seo'
import { Breadcrumb } from '@/components/seo/breadcrumb'

export const metadata: Metadata = generateSEOMetadata({
  title: 'Projects',
  description: 'Explore my portfolio of web development projects, applications, and open-source contributions. Discover innovative solutions built with React, Next.js, Node.js, and modern web technologies.',
  keywords: ['projects', 'portfolio', 'web development', 'applications', 'open source', 'react', 'nextjs', 'nodejs'],
  url: '/projects',
})

export default function ProjectsPage() {
  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Breadcrumb />
      </div>
      <ProjectsHero />
      <ProjectsGrid />
    </div>
  )
}