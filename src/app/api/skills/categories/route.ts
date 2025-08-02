import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Skill from '@/models/Skill'
import { ApiResponse } from '@/types'

// GET /api/skills/categories - Get all unique skill categories with counts
export async function GET(request: NextRequest) {
  try {
    await connectDB()

    // Aggregate categories with counts
    const categoryStats = await Skill.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 },
          avgYearsExperience: { $avg: '$yearsOfExperience' },
          levels: { $addToSet: '$level' }
        }
      },
      {
        $project: {
          category: '$_id',
          count: 1,
          avgYearsExperience: { $round: ['$avgYearsExperience', 1] },
          levels: 1,
          _id: 0
        }
      },
      { $sort: { count: -1 } }
    ])

    const response: ApiResponse = {
      success: true,
      data: categoryStats
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching skill categories:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch skill categories' },
      { status: 500 }
    )
  }
}