import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Certification from '@/models/Certification'
import { ApiResponse, PaginatedResponse, ICertification } from '@/types'

// GET /api/certifications - Get all certifications with pagination and filtering
export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const search = searchParams.get('search') || ''
    const issuer = searchParams.get('issuer') || ''
    const expired = searchParams.get('expired')
    const sort = searchParams.get('sort') || 'issueDate'
    const order = searchParams.get('order') || 'desc'

    // Build query
    const query: any = {}
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { issuer: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ]
    }

    if (issuer) {
      query.issuer = { $regex: issuer, $options: 'i' }
    }

    if (expired !== null) {
      const now = new Date()
      if (expired === 'true') {
        query.expiryDate = { $lt: now }
      } else if (expired === 'false') {
        query.$or = [
          { expiryDate: { $gte: now } },
          { expiryDate: null }
        ]
      }
    }

    // Calculate pagination
    const skip = (page - 1) * limit
    const sortOrder = order === 'desc' ? -1 : 1

    // Execute query
    const [certificationsResult, total] = await Promise.all([
      Certification.find(query)
        .sort({ [sort]: sortOrder })
        .skip(skip)
        .limit(limit)
        .lean(),
      Certification.countDocuments(query)
    ])
    
    const certifications = certificationsResult as unknown as ICertification[]

    const totalPages = Math.ceil(total / limit)

    const response: PaginatedResponse<ICertification> = {
      data: certifications,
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
    console.error('Error fetching certifications:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch certifications' },
      { status: 500 }
    )
  }
}

// POST /api/certifications - Create new certification
export async function POST(request: NextRequest) {
  try {
    await connectDB()

    const body = await request.json()
    const {
      name,
      issuer,
      issueDate,
      expiryDate,
      credentialId,
      url,
      description
    } = body

    // Validation
    if (!name || !issuer || !issueDate) {
      return NextResponse.json(
        { success: false, error: 'Name, issuer, and issue date are required' },
        { status: 400 }
      )
    }

    // Validate dates
    const issue = new Date(issueDate)
    const expiry = expiryDate ? new Date(expiryDate) : null

    if (expiry && expiry <= issue) {
      return NextResponse.json(
        { success: false, error: 'Expiry date must be after issue date' },
        { status: 400 }
      )
    }

    const certification = new Certification({
      name,
      issuer,
      issueDate: issue,
      expiryDate: expiry,
      credentialId,
      url,
      description
    })

    await certification.save()

    const response: ApiResponse<ICertification> = {
      success: true,
      data: certification,
      message: 'Certification created successfully'
    }

    return NextResponse.json(response, { status: 201 })
  } catch (error: any) {
    console.error('Error creating certification:', error)
    
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, error: 'Failed to create certification' },
      { status: 500 }
    )
  }
}