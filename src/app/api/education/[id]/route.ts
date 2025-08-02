import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Education from '@/models/Education'
import { ApiResponse, IEducation } from '@/types'
import mongoose from 'mongoose'

// GET /api/education/[id] - Get education record by ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()

    const { id } = params

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid education ID' },
        { status: 400 }
      )
    }

    const education = await Education.findById(id).lean()

    if (!education) {
      return NextResponse.json(
        { success: false, error: 'Education record not found' },
        { status: 404 }
      )
    }

    const response: ApiResponse<IEducation> = {
      success: true,
      data: education as unknown as IEducation
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching education record:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch education record' },
      { status: 500 }
    )
  }
}

// PUT /api/education/[id] - Update education record by ID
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
        { success: false, error: 'Invalid education ID' },
        { status: 400 }
      )
    }

    const {
      institution,
      degree,
      field,
      description,
      startDate,
      endDate,
      current,
      gpa
    } = body

    const updateData: any = {}
    
    if (institution !== undefined) updateData.institution = institution
    if (degree !== undefined) updateData.degree = degree
    if (field !== undefined) updateData.field = field
    if (description !== undefined) updateData.description = description
    if (current !== undefined) updateData.current = current
    if (gpa !== undefined) updateData.gpa = gpa
    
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

    // Validate current education logic
    if (updateData.current && updateData.endDate) {
      return NextResponse.json(
        { success: false, error: 'Current education cannot have an end date' },
        { status: 400 }
      )
    }

    // Validate GPA
    if (updateData.gpa !== undefined && (updateData.gpa < 0 || updateData.gpa > 4.0)) {
      return NextResponse.json(
        { success: false, error: 'GPA must be between 0 and 4.0' },
        { status: 400 }
      )
    }

    const education = await Education.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).lean()

    if (!education) {
      return NextResponse.json(
        { success: false, error: 'Education record not found' },
        { status: 404 }
      )
    }

    const response: ApiResponse<IEducation> = {
      success: true,
      data: education as unknown as IEducation,
      message: 'Education record updated successfully'
    }

    return NextResponse.json(response)
  } catch (error: any) {
    console.error('Error updating education record:', error)
    
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, error: 'Failed to update education record' },
      { status: 500 }
    )
  }
}

// DELETE /api/education/[id] - Delete education record by ID
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()

    const { id } = params

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid education ID' },
        { status: 400 }
      )
    }

    const education = await Education.findByIdAndDelete(id).lean()

    if (!education) {
      return NextResponse.json(
        { success: false, error: 'Education record not found' },
        { status: 404 }
      )
    }

    const response: ApiResponse = {
      success: true,
      message: 'Education record deleted successfully'
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error deleting education record:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete education record' },
      { status: 500 }
    )
  }
}