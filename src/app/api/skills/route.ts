import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Skill from '@/models/Skill'
import { ApiResponse, PaginatedResponse, ISkill } from '@/types'

// GET /api/skills - Get all skills with pagination and filtering
export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '50')
    const search = searchParams.get('search') || ''
    const category = searchParams.get('category') || ''
    const level = searchParams.get('level') || ''
    const sort = searchParams.get('sort') || 'category'
    const order = searchParams.get('order') || 'asc'

    // Build query
    const query: any = {}
    
    if (search) {
      query.$text = { $search: search }
    }

    if (category) {
      query.category = category
    }

    if (level) {
      query.level = level
    }

    // Calculate pagination
    const skip = (page - 1) * limit
    const sortOrder = order === 'desc' ? -1 : 1

    // Execute query
    const [skills, total] = await Promise.all([
      Skill.find(query)
        .sort({ [sort]: sortOrder })
        .skip(skip)
        .limit(limit)
        .lean(),
      Skill.countDocuments(query)
    ])

    const totalPages = Math.ceil(total / limit)

    const response: PaginatedResponse<ISkill> = {
      data: skills as unknown as ISkill[],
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
    console.error('Error fetching skills:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch skills' },
      { status: 500 }
    )
  }
}

// POST /api/skills - Create new skill
export async function POST(request: NextRequest) {
  try {
    await connectDB()

    const body = await request.json()
    const {
      name,
      level,
      category,
      description,
      yearsOfExperience
    } = body

    // Validation
    if (!name || !level || !category || yearsOfExperience === undefined) {
      return NextResponse.json(
        { success: false, error: 'Name, level, category, and years of experience are required' },
        { status: 400 }
      )
    }

    // Check if skill already exists
    const existingSkill = await Skill.findOne({ 
      name: { $regex: new RegExp(`^${name}$`, 'i') },
      category: { $regex: new RegExp(`^${category}$`, 'i') }
    })

    if (existingSkill) {
      return NextResponse.json(
        { success: false, error: 'Skill already exists in this category' },
        { status: 400 }
      )
    }

    const skill = new Skill({
      name,
      level,
      category,
      description,
      yearsOfExperience
    })

    await skill.save()

    const response: ApiResponse<ISkill> = {
      success: true,
      data: skill,
      message: 'Skill created successfully'
    }

    return NextResponse.json(response, { status: 201 })
  } catch (error: any) {
    console.error('Error creating skill:', error)
    
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, error: 'Failed to create skill' },
      { status: 500 }
    )
  }
}