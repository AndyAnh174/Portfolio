import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Education from '@/models/Education'
import { ApiResponse, PaginatedResponse, IEducation } from '@/types'

// GET /api/education - Get all education records with pagination and filtering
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
        { institution: { $regex: search, $options: 'i' } },
        { degree: { $regex: search, $options: 'i' } },
        { field: { $regex: search, $options: 'i' } },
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
    const [educations, total] = await Promise.all([
      Education.find(query)
        .sort({ [sort]: sortOrder })
        .skip(skip)
        .limit(limit)
        .lean(),
      Education.countDocuments(query)
    ])

    const totalPages = Math.ceil(total / limit)

    const response: PaginatedResponse<IEducation> = {
      data: educations as unknown as IEducation[],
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
    console.error('Error fetching education records:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch education records' },
      { status: 500 }
    )
  }
}

// POST /api/education - Create new education record
export async function POST(request: NextRequest) {
  try {
    await connectDB()

    const body = await request.json()
    const {
      institution,
      degree,
      field,
      description,
      startDate,
      endDate,
      current = false,
      gpa
    } = body

    // Validation
    if (!institution || !degree || !field || !startDate) {
      return NextResponse.json(
        { success: false, error: 'Institution, degree, field, and start date are required' },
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
        { success: false, error: 'Current education cannot have an end date' },
        { status: 400 }
      )
    }

    // Validate GPA
    if (gpa !== undefined && (gpa < 0 || gpa > 4.0)) {
      return NextResponse.json(
        { success: false, error: 'GPA must be between 0 and 4.0' },
        { status: 400 }
      )
    }

    const education = new Education({
      institution,
      degree,
      field,
      description,
      startDate: start,
      endDate: end,
      current,
      gpa
    })

    await education.save()

    const response: ApiResponse<IEducation> = {
      success: true,
      data: education,
      message: 'Education record created successfully'
    }

    return NextResponse.json(response, { status: 201 })
  } catch (error: any) {
    console.error('Error creating education record:', error)
    
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, error: 'Failed to create education record' },
      { status: 500 }
    )
  }
}