import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, Calendar, Clock, Tag, User } from 'lucide-react'
import connectDB from '@/lib/mongodb'
import BlogPost from '@/models/BlogPost'
import { generateMetadata as generateSEOMetadata, extractKeywords } from '@/lib/seo'
import { Breadcrumb } from '@/components/seo/breadcrumb'
import { BlogPostStructuredData } from '@/components/seo/structured-data'
import { IBlogPost } from '@/types'

interface BlogPostPageProps {
  params: { slug: string }
}

async function getBlogPost(slug: string): Promise<IBlogPost | null> {
  try {
    await connectDB()
    const post = await BlogPost.findOne({ 
      slug, 
      status: 'published',
      publishedAt: { $lte: new Date() }
    }).lean()
    return post ? JSON.parse(JSON.stringify(post)) : null
  } catch (error) {
    console.error('Error fetching blog post:', error)
    return null
  }
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const post = await getBlogPost(params.slug)
  
  if (!post) {
    return generateSEOMetadata({
      title: 'Blog Post Not Found',
      description: 'The requested blog post could not be found.',
      noIndex: true,
    })
  }

  const contentKeywords = extractKeywords(post.content, 5)
  const allKeywords = [...post.tags, ...contentKeywords, 'blog', 'tutorial', 'web development']

  return generateSEOMetadata({
    title: post.title,
    description: post.excerpt,
    keywords: allKeywords,
    image: post.imageUrl,
    url: `/blog/${post.slug}`,
    type: 'article',
    publishedTime: post.publishedAt?.toString() || post.createdAt.toString(),
    modifiedTime: post.updatedAt.toString(),
  })
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = await getBlogPost(params.slug)

  if (!post) {
    notFound()
  }

  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Blog', url: '/blog' },
    { name: post.title, url: `/blog/${post.slug}` },
  ]

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <>
      <BlogPostStructuredData {...post} />
      
      <div className="min-h-screen bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Breadcrumb customItems={breadcrumbItems} />
        </div>

        {/* Back Button */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <Link
            href="/blog"
            className="inline-flex items-center text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Blog
          </Link>
        </div>

        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          {/* Header */}
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              {post.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-6 text-gray-600 dark:text-gray-400 mb-8">
              <div className="flex items-center">
                <User size={16} className="mr-2" />
                <span>Your Name</span>
              </div>
              
              <div className="flex items-center">
                <Calendar size={16} className="mr-2" />
                <span>{formatDate(post.publishedAt?.toString() || post.createdAt.toString())}</span>
              </div>
              
              <div className="flex items-center">
                <Clock size={16} className="mr-2" />
                <span>{post.readTime} min read</span>
              </div>
            </div>

            {/* Featured Image */}
            {post.imageUrl && (
              <div className="relative aspect-video rounded-lg overflow-hidden shadow-2xl mb-8">
                <Image
                  src={post.imageUrl}
                  alt={post.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            )}

            {/* Excerpt */}
            <div className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed mb-8 p-6 bg-gray-50 dark:bg-gray-800 rounded-lg border-l-4 border-primary-500">
              {post.excerpt}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/blog/tag/${encodeURIComponent(tag)}`}
                  className="inline-flex items-center px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-sm hover:bg-primary-200 dark:hover:bg-primary-800 transition-colors"
                >
                  <Tag size={12} className="mr-1" />
                  {tag}
                </Link>
              ))}
            </div>
          </header>

          {/* Content */}
          <div className="prose prose-lg max-w-none dark:prose-invert">
            <div 
              dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br />') }}
              className="text-gray-700 dark:text-gray-300 leading-relaxed"
            />
          </div>

          {/* Footer */}
          <footer className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  Share this post
                </h3>
                <div className="flex space-x-4">
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(`${process.env.NEXTAUTH_URL}/blog/${post.slug}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    Twitter
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${process.env.NEXTAUTH_URL}/blog/${post.slug}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
              
              <div className="text-right">
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Last updated: {formatDate(post.updatedAt.toString())}
                </p>
              </div>
            </div>
          </footer>

          {/* Related Posts */}
          <section className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              More Blog Posts
            </h2>
            <div className="text-center">
              <Link
                href="/blog"
                className="inline-flex items-center px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
              >
                View All Posts
              </Link>
            </div>
          </section>
        </article>
      </div>
    </>
  )
}