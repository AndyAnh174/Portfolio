import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Certification from '@/models/Certification'
import { ApiResponse, ICertification } from '@/types'
import mongoose from 'mongoose'

// GET /api/certifications/[id] - Get certification by ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()

    const { id } = params

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid certification ID' },
        { status: 400 }
      )
    }

    const certification = await Certification.findById(id).lean() as unknown as ICertification | null

    if (!certification) {
      return NextResponse.json(
        { success: false, error: 'Certification not found' },
        { status: 404 }
      )
    }

    const response: ApiResponse<ICertification> = {
      success: true,
      data: certification
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching certification:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch certification' },
      { status: 500 }
    )
  }
}

// PUT /api/certifications/[id] - Update certification by ID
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
        { success: false, error: 'Invalid certification ID' },
        { status: 400 }
      )
    }

    const {
      name,
      issuer,
      issueDate,
      expiryDate,
      credentialId,
      url,
      description
    } = body

    const updateData: any = {}
    
    if (name !== undefined) updateData.name = name
    if (issuer !== undefined) updateData.issuer = issuer
    if (credentialId !== undefined) updateData.credentialId = credentialId
    if (url !== undefined) updateData.url = url
    if (description !== undefined) updateData.description = description
    
    if (issueDate !== undefined) {
      updateData.issueDate = new Date(issueDate)
    }
    
    if (expiryDate !== undefined) {
      updateData.expiryDate = expiryDate ? new Date(expiryDate) : null
    }

    // Validate dates if both are provided
    if (updateData.issueDate && updateData.expiryDate && updateData.expiryDate <= updateData.issueDate) {
      return NextResponse.json(
        { success: false, error: 'Expiry date must be after issue date' },
        { status: 400 }
      )
    }

    const certification = await Certification.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).lean() as unknown as ICertification | null

    if (!certification) {
      return NextResponse.json(
        { success: false, error: 'Certification not found' },
        { status: 404 }
      )
    }

    const response: ApiResponse<ICertification> = {
      success: true,
      data: certification,
      message: 'Certification updated successfully'
    }

    return NextResponse.json(response)
  } catch (error: any) {
    console.error('Error updating certification:', error)
    
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, error: 'Failed to update certification' },
      { status: 500 }
    )
  }
}

// DELETE /api/certifications/[id] - Delete certification by ID
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()

    const { id } = params

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid certification ID' },
        { status: 400 }
      )
    }

    const certification = await Certification.findByIdAndDelete(id).lean() as unknown as ICertification | null

    if (!certification) {
      return NextResponse.json(
        { success: false, error: 'Certification not found' },
        { status: 404 }
      )
    }

    const response: ApiResponse = {
      success: true,
      message: 'Certification deleted successfully'
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error deleting certification:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete certification' },
      { status: 500 }
    )
  }
}