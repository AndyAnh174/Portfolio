import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Experience from '@/models/Experience'
import { ApiResponse, IExperience } from '@/types'
import mongoose from 'mongoose'

// GET /api/experience/[id] - Get experience by ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()

    const { id } = params

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid experience ID' },
        { status: 400 }
      )
    }

    const experience = await Experience.findById(id).lean()

    if (!experience) {
      return NextResponse.json(
        { success: false, error: 'Experience not found' },
        { status: 404 }
      )
    }

    const response: ApiResponse<IExperience> = {
      success: true,
      data: experience as unknown as IExperience
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching experience:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch experience' },
      { status: 500 }
    )
  }
}

// PUT /api/experience/[id] - Update experience by ID
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()

    const { id } = params
    const body = await request.json()

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid experience ID' },
        { status: 400 }
      )
    }

    const {
      company,
      position,
      description,
      startDate,
      endDate,
      current,
      url,
      location,
      skills
    } = body

    const updateData: any = {}
    
    if (company !== undefined) updateData.company = company
    if (position !== undefined) updateData.position = position
    if (description !== undefined) updateData.description = description
    if (location !== undefined) updateData.location = location
    if (url !== undefined) updateData.url = url
    if (skills !== undefined) updateData.skills = skills
    if (current !== undefined) updateData.current = current
    
    if (startDate !== undefined) {
      updateData.startDate = new Date(startDate)
    }
    
    if (endDate !== undefined) {
      updateData.endDate = endDate ? new Date(endDate) : null
    }

    // Validate dates if both are provided
    if (updateData.startDate && updateData.endDate && updateData.endDate <= updateData.startDate) {
      return NextResponse.json(
        { success: false, error: 'End date must be after start date' },
        { status: 400 }
      )
    }

    // Validate current position logic
    if (updateData.current && updateData.endDate) {
      return NextResponse.json(
        { success: false, error: 'Current position cannot have an end date' },
        { status: 400 }
      )
    }

    const experience = await Experience.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).lean()

    if (!experience) {
      return NextResponse.json(
        { success: false, error: 'Experience not found' },
        { status: 404 }
      )
    }

    const response: ApiResponse<IExperience> = {
      success: true,
      data: experience as unknown as IExperience,
      message: 'Experience updated successfully'
    }

    return NextResponse.json(response)
  } catch (error: any) {
    console.error('Error updating experience:', error)
    
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, error: 'Failed to update experience' },
      { status: 500 }
    )
  }
}

// DELETE /api/experience/[id] - Delete experience by ID
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()

    const { id } = params

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid experience ID' },
        { status: 400 }
      )
    }

    const experience = await Experience.findByIdAndDelete(id).lean()

    if (!experience) {
      return NextResponse.json(
        { success: false, error: 'Experience not found' },
        { status: 404 }
      )
    }

    const response: ApiResponse = {
      success: true,
      message: 'Experience deleted successfully'
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error deleting experience:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete experience' },
      { status: 500 }
    )
  }
}