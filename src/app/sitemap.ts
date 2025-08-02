import { MetadataRoute } from 'next'
import connectDB from '@/lib/mongodb'
import BlogPost from '@/models/BlogPost'
import Project from '@/models/Project'
import { SEO_CONFIG } from '@/lib/seo'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SEO_CONFIG.siteUrl

  // Static pages
  const staticPages = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 1,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'daily' as const,
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
  ]

  try {
    await connectDB()

    // Get published blog posts
    const blogPosts = await BlogPost.find({ 
      status: 'published',
      publishedAt: { $lte: new Date() }
    })
      .select('slug updatedAt publishedAt')
      .sort({ publishedAt: -1 })
      .lean()

    const blogPages = blogPosts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    }))

    // Get active projects
    const projects = await Project.find({ status: 'active' })
      .select('_id updatedAt')
      .sort({ createdAt: -1 })
      .lean()

    const projectPages = projects.map((project) => ({
      url: `${baseUrl}/projects/${project._id}`,
      lastModified: new Date(project.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    }))

    // Get blog tags
    const tagStats = await BlogPost.aggregate([
      { 
        $match: { 
          status: 'published',
          publishedAt: { $lte: new Date() }
        } 
      },
      { $unwind: '$tags' },
      {
        $group: {
          _id: '$tags',
          count: { $sum: 1 },
          lastModified: { $max: '$updatedAt' }
        }
      },
      { $match: { count: { $gte: 2 } } }, // Only tags with 2+ posts
    ])

    const tagPages = tagStats.map((tag) => ({
      url: `${baseUrl}/blog/tag/${encodeURIComponent(tag._id)}`,
      lastModified: new Date(tag.lastModified),
      changeFrequency: 'weekly' as const,
      priority: 0.5,
    }))

    return [
      ...staticPages,
      ...blogPages,
      ...projectPages,
      ...tagPages,
    ]
  } catch (error) {
    console.error('Error generating sitemap:', error)
    // Return static pages only if database connection fails
    return staticPages
  }
}