import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Project from '@/models/Project'
import { ApiResponse, PaginatedResponse, IProject } from '@/types'

// GET /api/projects - Get all projects with pagination and filtering
export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search') || ''
    const featured = searchParams.get('featured')
    const status = searchParams.get('status') || 'active'
    const sort = searchParams.get('sort') || 'createdAt'
    const order = searchParams.get('order') || 'desc'

    // Build query
    const query: any = { status }
    
    if (featured !== null) {
      query.featured = featured === 'true'
    }

    if (search) {
      query.$text = { $search: search }
    }

    // Calculate pagination
    const skip = (page - 1) * limit
    const sortOrder = order === 'desc' ? -1 : 1

    // Execute query
    const [projects, total] = await Promise.all([
      Project.find(query)
        .sort({ [sort]: sortOrder })
        .skip(skip)
        .limit(limit)
        .lean(),
      Project.countDocuments(query)
    ])

    const totalPages = Math.ceil(total / limit)

    const response: PaginatedResponse<IProject> = {
      data: projects as unknown as IProject[],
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
    console.error('Error fetching projects:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch projects' },
      { status: 500 }
    )
  }
}

// POST /api/projects - Create new project
export async function POST(request: NextRequest) {
  try {
    await connectDB()

    const body = await request.json()
    const {
      title,
      description,
      excerpt,
      imageUrl,
      githubUrl,
      demoUrl,
      techStack,
      featured = false
    } = body

    // Validation
    if (!title || !description || !excerpt || !imageUrl || !techStack?.length) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const project = new Project({
      title,
      description,
      excerpt,
      imageUrl,
      githubUrl,
      demoUrl,
      techStack,
      featured,
      status: 'active'
    })

    await project.save()

    const response: ApiResponse<IProject> = {
      success: true,
      data: project,
      message: 'Project created successfully'
    }

    return NextResponse.json(response, { status: 201 })
  } catch (error: any) {
    console.error('Error creating project:', error)
    
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, error: 'Failed to create project' },
      { status: 500 }
    )
  }
}