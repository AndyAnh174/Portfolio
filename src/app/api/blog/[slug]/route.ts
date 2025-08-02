import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import BlogPost from '@/models/BlogPost'
import { ApiResponse, IBlogPost } from '@/types'
import { calculateReadingTime } from '@/utils/reading-time'
import { generateSlug } from '@/utils/slug'

// GET /api/blog/[slug] - Get blog post by slug
export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    await connectDB()

    const { slug } = params

    const blogPost = await BlogPost.findOne({ slug }).lean() as unknown as IBlogPost | null

    if (!blogPost) {
      return NextResponse.json(
        { success: false, error: 'Blog post not found' },
        { status: 404 }
      )
    }

    // For public access, only return published posts
    const { searchParams } = new URL(request.url)
    const isAdmin = searchParams.get('admin') === 'true'
    
    if (!isAdmin && blogPost.status !== 'published') {
      return NextResponse.json(
        { success: false, error: 'Blog post not found' },
        { status: 404 }
      )
    }

    const response: ApiResponse<IBlogPost> = {
      success: true,
      data: blogPost
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching blog post:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch blog post' },
      { status: 500 }
    )
  }
}

// PUT /api/blog/[slug] - Update blog post by slug
export async function PUT(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    await connectDB()

    const { slug } = params
    const body = await request.json()

    // First, find the existing blog post
    const existingPost = await BlogPost.findOne({ slug }).lean() as unknown as IBlogPost | null
    if (!existingPost) {
      return NextResponse.json(
        { success: false, error: 'Blog post not found' },
        { status: 404 }
      )
    }

    const {
      title,
      content,
      excerpt,
      tags,
      imageUrl,
      status
    } = body

    const updateData: any = {}
    
    if (title !== undefined) {
      updateData.title = title
      // Generate new slug if title changed
      const newSlug = generateSlug(title)
      if (newSlug !== slug) {
        // Ensure new slug is unique
        let uniqueSlug = newSlug
        let counter = 1
        let slugExists = await BlogPost.findOne({ slug: uniqueSlug, _id: { $ne: existingPost._id } })
        while (slugExists) {
          uniqueSlug = `${newSlug}-${counter}`
          slugExists = await BlogPost.findOne({ slug: uniqueSlug, _id: { $ne: existingPost._id } })
          counter++
        }
        updateData.slug = uniqueSlug
      }
    }
    
    if (content !== undefined) {
      updateData.content = content
      updateData.readTime = calculateReadingTime(content)
    }
    
    if (excerpt !== undefined) updateData.excerpt = excerpt
    if (imageUrl !== undefined) updateData.imageUrl = imageUrl
    
    if (tags !== undefined) {
      updateData.tags = tags.map((tag: string) => tag.toLowerCase().trim())
    }
    
    if (status !== undefined) {
      updateData.status = status
      // Set publishedAt when publishing for the first time
      if (status === 'published') {
        const existingPost = await BlogPost.findOne({ slug })
        if (existingPost && !existingPost.publishedAt) {
          updateData.publishedAt = new Date()
        }
      }
    }

    const blogPost = await BlogPost.findOneAndUpdate(
      { slug },
      updateData,
      { new: true, runValidators: true }
    ).lean() as unknown as IBlogPost | null

    if (!blogPost) {
      return NextResponse.json(
        { success: false, error: 'Blog post not found' },
        { status: 404 }
      )
    }

    const response: ApiResponse<IBlogPost> = {
      success: true,
      data: blogPost,
      message: 'Blog post updated successfully'
    }

    return NextResponse.json(response)
  } catch (error: any) {
    console.error('Error updating blog post:', error)
    
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, error: 'Failed to update blog post' },
      { status: 500 }
    )
  }
}

// DELETE /api/blog/[slug] - Delete blog post by slug
export async function DELETE(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    await connectDB()

    const { slug } = params

    const blogPost = await BlogPost.findOneAndDelete({ slug }).lean()

    if (!blogPost) {
      return NextResponse.json(
        { success: false, error: 'Blog post not found' },
        { status: 404 }
      )
    }

    const response: ApiResponse = {
      success: true,
      message: 'Blog post deleted successfully'
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error deleting blog post:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete blog post' },
      { status: 500 }
    )
  }
}