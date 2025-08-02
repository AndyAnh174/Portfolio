import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Calendar, Clock, Tag as TagIcon, ArrowLeft } from 'lucide-react'
import connectDB from '@/lib/mongodb'
import BlogPost from '@/models/BlogPost'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'
import { Breadcrumb } from '@/components/seo/breadcrumb'
import { IBlogPost } from '@/types'

interface TagPageProps {
  params: { tag: string }
}

async function getPostsByTag(tag: string): Promise<IBlogPost[]> {
  try {
    await connectDB()
    const decodedTag = decodeURIComponent(tag)
    const posts = await BlogPost.find({ 
      tags: decodedTag,
      status: 'published',
      publishedAt: { $lte: new Date() }
    })
      .sort({ publishedAt: -1 })
      .lean()
    return posts ? JSON.parse(JSON.stringify(posts)) : []
  } catch (error) {
    console.error('Error fetching posts by tag:', error)
    return []
  }
}

export async function generateMetadata({ params }: TagPageProps): Promise<Metadata> {
  const decodedTag = decodeURIComponent(params.tag)
  const posts = await getPostsByTag(params.tag)
  
  if (posts.length === 0) {
    return generateSEOMetadata({
      title: `Tag: ${decodedTag} - No Posts Found`,
      description: `No blog posts found for the tag "${decodedTag}".`,
      noIndex: true,
    })
  }

  return generateSEOMetadata({
    title: `Tag: ${decodedTag}`,
    description: `Browse ${posts.length} blog posts tagged with "${decodedTag}". Discover articles about ${decodedTag} and related topics.`,
    keywords: [decodedTag, 'blog', 'articles', 'tutorials'],
    url: `/blog/tag/${params.tag}`,
  })
}

export default async function TagPage({ params }: TagPageProps) {
  const decodedTag = decodeURIComponent(params.tag)
  const posts = await getPostsByTag(params.tag)

  if (posts.length === 0) {
    notFound()
  }

  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Blog', url: '/blog' },
    { name: `Tag: ${decodedTag}`, url: `/blog/tag/${params.tag}` },
  ]

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Breadcrumb customItems={breadcrumbItems} />
      </div>

      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <Link
          href="/blog"
          className="inline-flex items-center text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" />
          Back to Blog
        </Link>
      </div>

      {/* Header */}
      <section className="py-12 bg-gradient-to-br from-primary-50 to-blue-100 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center px-4 py-2 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full mb-6">
            <TagIcon size={20} className="mr-2" />
            <span className="font-medium">{decodedTag}</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Posts tagged "{decodedTag}"
          </h1>
          
          <p className="text-xl text-gray-600 dark:text-gray-300">
            {posts.length} {posts.length === 1 ? 'post' : 'posts'} found
          </p>
        </div>
      </section>

      {/* Posts Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <article key={post._id} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                {post.imageUrl && (
                  <div className="relative h-48">
                    <Image
                      src={post.imageUrl}
                      alt={post.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-3">
                    <Calendar size={16} className="mr-1" />
                    <span>{formatDate(post.publishedAt?.toString() || post.createdAt.toString())}</span>
                    <span className="mx-2">•</span>
                    <Clock size={16} className="mr-1" />
                    <span>{post.readTime} min read</span>
                  </div>
                  
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2">
                    <Link 
                      href={`/blog/${post.slug}`}
                      className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  
                  <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.slice(0, 3).map((tag) => (
                      <Link
                        key={tag}
                        href={`/blog/tag/${encodeURIComponent(tag)}`}
                        className={`inline-flex items-center px-2 py-1 text-xs rounded-full transition-colors ${
                          tag === decodedTag
                            ? 'bg-primary-200 dark:bg-primary-800 text-primary-800 dark:text-primary-200'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-primary-100 dark:hover:bg-primary-900'
                        }`}
                      >
                        <TagIcon size={12} className="mr-1" />
                        {tag}
                      </Link>
                    ))}
                    {post.tags.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs rounded-full">
                        +{post.tags.length - 3} more
                      </span>
                    )}
                  </div>
                  
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium text-sm transition-colors"
                  >
                    Read More →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}