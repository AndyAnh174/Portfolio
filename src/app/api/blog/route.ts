import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import BlogPost from '@/models/BlogPost'
import { ApiResponse, PaginatedResponse, IBlogPost } from '@/types'
import { calculateReadingTime } from '@/utils/reading-time'
import { generateSlug } from '@/utils/slug'

// GET /api/blog - Get all blog posts with pagination and filtering
export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search') || ''
    const status = searchParams.get('status') || 'published'
    const tag = searchParams.get('tag') || ''
    const sort = searchParams.get('sort') || 'publishedAt'
    const order = searchParams.get('order') || 'desc'

    // Build query
    const query: any = {}
    
    // For public access, only show published posts
    if (status === 'published') {
      query.status = 'published'
      query.publishedAt = { $lte: new Date() }
    } else {
      // For admin access, allow filtering by status
      query.status = status
    }

    if (search) {
      query.$text = { $search: search }
    }

    if (tag) {
      query.tags = { $in: [tag] }
    }

    // Calculate pagination
    const skip = (page - 1) * limit
    const sortOrder = order === 'desc' ? -1 : 1

    // Execute query
    const [postsResult, total] = await Promise.all([
      BlogPost.find(query)
        .sort({ [sort]: sortOrder })
        .skip(skip)
        .limit(limit)
        .lean(),
      BlogPost.countDocuments(query)
    ])
    
    const posts = postsResult as unknown as IBlogPost[]

    const totalPages = Math.ceil(total / limit)

    const response: PaginatedResponse<IBlogPost> = {
      data: posts,
      pagination: {
        page,
        limit,
        total,
        pages: totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1
      }
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching blog posts:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch blog posts' },
      { status: 500 }
    )
  }
}

// POST /api/blog - Create new blog post
export async function POST(request: NextRequest) {
  try {
    await connectDB()

    const body = await request.json()
    const {
      title,
      content,
      excerpt,
      tags = [],
      imageUrl,
      status = 'draft'
    } = body

    // Validation
    if (!title || !content || !excerpt) {
      return NextResponse.json(
        { success: false, error: 'Title, content, and excerpt are required' },
        { status: 400 }
      )
    }

    // Generate slug from title
    let slug = generateSlug(title)
    
    // Ensure slug is unique
    let slugExists = await BlogPost.findOne({ slug })
    let counter = 1
    while (slugExists) {
      slug = `${generateSlug(title)}-${counter}`
      slugExists = await BlogPost.findOne({ slug })
      counter++
    }

    // Calculate reading time
    const readTime = calculateReadingTime(content)

    const blogPost = new BlogPost({
      title,
      slug,
      content,
      excerpt,
      tags: tags.map((tag: string) => tag.toLowerCase().trim()),
      imageUrl,
      status,
      readTime,
      publishedAt: status === 'published' ? new Date() : null
    })

    await blogPost.save()

    const response: ApiResponse<IBlogPost> = {
      success: true,
      data: blogPost,
      message: 'Blog post created successfully'
    }

    return NextResponse.json(response, { status: 201 })
  } catch (error: any) {
    console.error('Error creating blog post:', error)
    
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, error: 'Failed to create blog post' },
      { status: 500 }
    )
  }
}