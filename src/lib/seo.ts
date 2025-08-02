import { Metadata } from 'next'

// SEO Constants
export const SEO_CONFIG = {
  siteName: 'Andy Anh',
  siteUrl: process.env.NEXTAUTH_URL || 'http://localhost:3000',
  defaultTitle: 'Andy Anh - Hồ Việt Anh',
  defaultDescription: 'Personal portfolio and blog showcasing projects, skills, and thoughts about web development',
  defaultKeywords: [
    'portfolio',
    'blog',
    'full stack developer',
    'web development',
    'react',
    'nextjs',
    'typescript',
    'javascript',
    'nodejs',
    'mongodb'
  ],
  author: {
    name: 'Hồ Việt Anh',
    email: 'hovietanh147@gmail.com',
    twitter: '@yourusername',
    linkedin: 'https://test.com',
    github: 'https://github.com/yourusername'
  },
  social: {
    twitter: '@yourusername',
    linkedin: 'yourusername',
    github: 'yourusername'
  }
}

// Generate metadata for pages
export function generateMetadata({
  title,
  description,
  keywords = [],
  image,
  url,
  type = 'website',
  publishedTime,
  modifiedTime,
  authors,
  noIndex = false
}: {
  title?: string
  description?: string
  keywords?: string[]
  image?: string
  url?: string
  type?: 'website' | 'article'
  publishedTime?: string
  modifiedTime?: string
  authors?: string[]
  noIndex?: boolean
}): Metadata {
  const fullTitle = title 
    ? `${title} | ${SEO_CONFIG.siteName}`
    : SEO_CONFIG.defaultTitle

  const fullDescription = description || SEO_CONFIG.defaultDescription
  const fullKeywords = [...SEO_CONFIG.defaultKeywords, ...keywords]
  const fullUrl = url ? `${SEO_CONFIG.siteUrl}${url}` : SEO_CONFIG.siteUrl
  const fullImage = image || `${SEO_CONFIG.siteUrl}/og-image.jpg`

  const metadata: Metadata = {
    title: fullTitle,
    description: fullDescription,
    keywords: fullKeywords.join(', '),
    authors: authors ? authors.map(name => ({ name })) : [{ name: SEO_CONFIG.author.name }],
    creator: SEO_CONFIG.author.name,
    publisher: SEO_CONFIG.author.name,
    robots: noIndex ? 'noindex,nofollow' : 'index,follow',
    alternates: {
      canonical: fullUrl,
    },
    openGraph: {
      type,
      locale: 'en_US',
      url: fullUrl,
      title: fullTitle,
      description: fullDescription,
      siteName: SEO_CONFIG.siteName,
      images: [
        {
          url: fullImage,
          width: 1200,
          height: 630,
          alt: title || SEO_CONFIG.defaultTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: fullDescription,
      creator: SEO_CONFIG.social.twitter,
      images: [fullImage],
    },
  }

  // Add article-specific metadata
  if (type === 'article') {
    metadata.openGraph = {
      ...metadata.openGraph,
      type: 'article',
      publishedTime,
      modifiedTime,
      authors: authors || [SEO_CONFIG.author.name],
    }
  }

  return metadata
}

// Generate JSON-LD structured data
export function generateStructuredData(type: string, data: any) {
  const baseData = {
    '@context': 'https://schema.org',
    '@type': type,
  }

  switch (type) {
    case 'Person':
      return {
        ...baseData,
        name: data.name || SEO_CONFIG.author.name,
        email: data.email || SEO_CONFIG.author.email,
        url: SEO_CONFIG.siteUrl,
        image: data.image || `${SEO_CONFIG.siteUrl}/profile.jpg`,
        jobTitle: data.jobTitle || 'Full Stack Developer',
        worksFor: {
          '@type': 'Organization',
          name: data.company || 'Freelance'
        },
        sameAs: [
          SEO_CONFIG.author.linkedin,
          SEO_CONFIG.author.github,
          `https://twitter.com/${SEO_CONFIG.social.twitter.replace('@', '')}`
        ]
      }

    case 'WebSite':
      return {
        ...baseData,
        name: SEO_CONFIG.siteName,
        url: SEO_CONFIG.siteUrl,
        description: SEO_CONFIG.defaultDescription,
        author: {
          '@type': 'Person',
          name: SEO_CONFIG.author.name
        },
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SEO_CONFIG.siteUrl}/search?q={search_term_string}`,
          'query-input': 'required name=search_term_string'
        }
      }

    case 'BlogPosting':
      return {
        ...baseData,
        headline: data.title,
        description: data.excerpt,
        image: data.imageUrl || `${SEO_CONFIG.siteUrl}/og-image.jpg`,
        datePublished: data.publishedAt,
        dateModified: data.updatedAt,
        author: {
          '@type': 'Person',
          name: SEO_CONFIG.author.name,
          url: SEO_CONFIG.siteUrl
        },
        publisher: {
          '@type': 'Organization',
          name: SEO_CONFIG.siteName,
          logo: {
            '@type': 'ImageObject',
            url: `${SEO_CONFIG.siteUrl}/logo.png`
          }
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `${SEO_CONFIG.siteUrl}/blog/${data.slug}`
        },
        keywords: data.tags?.join(', '),
        wordCount: data.content?.split(' ').length,
        timeRequired: `PT${data.readTime || 5}M`
      }

    case 'CreativeWork':
      return {
        ...baseData,
        name: data.title,
        description: data.description,
        image: data.imageUrl,
        url: data.demoUrl,
        author: {
          '@type': 'Person',
          name: SEO_CONFIG.author.name
        },
        dateCreated: data.createdAt,
        programmingLanguage: data.techStack,
        codeRepository: data.githubUrl
      }

    case 'Organization':
      return {
        ...baseData,
        name: data.name || SEO_CONFIG.siteName,
        url: SEO_CONFIG.siteUrl,
        logo: `${SEO_CONFIG.siteUrl}/logo.png`,
        contactPoint: {
          '@type': 'ContactPoint',
          email: SEO_CONFIG.author.email,
          contactType: 'customer service'
        },
        sameAs: [
          SEO_CONFIG.author.linkedin,
          SEO_CONFIG.author.github
        ]
      }

    case 'BreadcrumbList':
      return {
        ...baseData,
        itemListElement: data.items.map((item: any, index: number) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: item.name,
          item: `${SEO_CONFIG.siteUrl}${item.url}`
        }))
      }

    default:
      return baseData
  }
}

// Generate breadcrumb data
export function generateBreadcrumbs(path: string) {
  const segments = path.split('/').filter(Boolean)
  const breadcrumbs = [{ name: 'Home', url: '/' }]

  let currentPath = ''
  segments.forEach(segment => {
    currentPath += `/${segment}`
    const name = segment.charAt(0).toUpperCase() + segment.slice(1)
    breadcrumbs.push({ name, url: currentPath })
  })

  return breadcrumbs
}

// SEO-friendly URL slug generator
export function generateSeoSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with hyphens
    .replace(/^-+|-+$/g, '') // Remove leading/trailing hyphens
    .substring(0, 60) // Limit length for SEO
}

// Extract keywords from content
export function extractKeywords(content: string, limit = 10): string[] {
  const stopWords = new Set([
    'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'must', 'can', 'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them'
  ])

  const words = content
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(word => word.length > 3 && !stopWords.has(word))

  const wordCount = words.reduce((acc, word) => {
    acc[word] = (acc[word] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  return Object.entries(wordCount)
    .sort(([, a], [, b]) => b - a)
    .slice(0, limit)
    .map(([word]) => word)
}