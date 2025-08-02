import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Experience from '@/models/Experience'
import { ApiResponse, PaginatedResponse, IExperience } from '@/types'

// GET /api/experience - Get all experiences with pagination and filtering
export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const search = searchParams.get('search') || ''
    const current = searchParams.get('current')
    const sort = searchParams.get('sort') || 'startDate'
    const order = searchParams.get('order') || 'desc'

    // Build query
    const query: any = {}
    
    if (search) {
      query.$or = [
        { company: { $regex: search, $options: 'i' } },
        { position: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ]
    }

    if (current !== null) {
      query.current = current === 'true'
    }

    // Calculate pagination
    const skip = (page - 1) * limit
    const sortOrder = order === 'desc' ? -1 : 1

    // Execute query
    const [experiences, total] = await Promise.all([
      Experience.find(query)
        .sort({ [sort]: sortOrder })
        .skip(skip)
        .limit(limit)
        .lean(),
      Experience.countDocuments(query)
    ])

    const totalPages = Math.ceil(total / limit)

    const response: PaginatedResponse<IExperience> = {
      data: experiences as unknown as IExperience[],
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
    console.error('Error fetching experiences:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch experiences' },
      { status: 500 }
    )
  }
}

// POST /api/experience - Create new experience
export async function POST(request: NextRequest) {
  try {
    await connectDB()

    const body = await request.json()
    const {
      company,
      position,
      description,
      startDate,
      endDate,
      current = false,
      url,
      location,
      skills = []
    } = body

    // Validation
    if (!company || !position || !description || !startDate || !location) {
      return NextResponse.json(
        { success: false, error: 'Company, position, description, start date, and location are required' },
        { status: 400 }
      )
    }

    // Validate dates
    const start = new Date(startDate)
    const end = endDate ? new Date(endDate) : null

    if (end && end <= start) {
      return NextResponse.json(
        { success: false, error: 'End date must be after start date' },
        { status: 400 }
      )
    }

    if (current && endDate) {
      return NextResponse.json(
        { success: false, error: 'Current position cannot have an end date' },
        { status: 400 }
      )
    }

    const experience = new Experience({
      company,
      position,
      description,
      startDate: start,
      endDate: end,
      current,
      url,
      location,
      skills
    })

    await experience.save()

    const response: ApiResponse<IExperience> = {
      success: true,
      data: experience,
      message: 'Experience created successfully'
    }

    return NextResponse.json(response, { status: 201 })
  } catch (error: any) {
    console.error('Error creating experience:', error)
    
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, error: 'Failed to create experience' },
      { status: 500 }
    )
  }
}