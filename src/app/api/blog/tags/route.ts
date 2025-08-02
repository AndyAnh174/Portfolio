import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import BlogPost from '@/models/BlogPost'
import { ApiResponse } from '@/types'

// GET /api/blog/tags - Get all unique tags with post counts
export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status') || 'published'

    // Build query
    const matchQuery: any = { status }
    if (status === 'published') {
      matchQuery.publishedAt = { $lte: new Date() }
    }

    // Aggregate tags with counts
    const tagStats = await BlogPost.aggregate([
      { $match: matchQuery },
      { $unwind: '$tags' },
      {
        $group: {
          _id: '$tags',
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          tag: '$_id',
          count: 1,
          _id: 0
        }
      },
      { $sort: { count: -1 } }
    ])

    const response: ApiResponse = {
      success: true,
      data: tagStats
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching blog tags:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch blog tags' },
      { status: 500 }
    )
  }
}