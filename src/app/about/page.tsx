import { Metadata } from 'next'
import { AboutHero } from '@/components/about/hero'
import { AboutSkills } from '@/components/about/skills'
import { AboutExperience } from '@/components/about/experience'
import { AboutEducation } from '@/components/about/education'
import { AboutCertifications } from '@/components/about/certifications'

import { generateMetadata as generateSEOMetadata } from '@/lib/seo'
import { Breadcrumb } from '@/components/seo/breadcrumb'

export const metadata: Metadata = generateSEOMetadata({
  title: 'About Me',
  description: 'Learn more about my background, skills, experience, and journey as a full-stack developer. Discover my technical expertise, professional experience, and passion for creating innovative web solutions.',
  keywords: ['about', 'developer', 'skills', 'experience', 'education', 'background', 'full stack', 'web development'],
  url: '/about',
})

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Breadcrumb />
      </div>
      <AboutHero />
      <AboutSkills />
      <AboutExperience />
      <AboutEducation />
      <AboutCertifications />
    </div>
  )
}