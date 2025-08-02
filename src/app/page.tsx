import { Metadata } from 'next'
import { Hero } from '@/components/hero'
import { FeaturedProjects } from '@/components/featured-projects'
import { LatestBlogPosts } from '@/components/latest-blog-posts'
import { Skills } from '@/components/skills'
import { Contact } from '@/components/contact'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'

export const metadata: Metadata = generateSEOMetadata({
  title: 'Home',
  description: 'Welcome to my portfolio! I\'m a passionate full-stack developer creating amazing web experiences with modern technologies like React, Next.js, and Node.js.',
  keywords: ['full stack developer', 'react developer', 'nextjs', 'portfolio', 'web development'],
  url: '/',
})

export default function Home() {
  return (
    <div className="space-y-20">
      <Hero />
      <FeaturedProjects />
      <Skills />
      <LatestBlogPosts />
      <Contact />
    </div>
  )
}