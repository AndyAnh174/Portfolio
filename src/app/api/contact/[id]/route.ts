import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Contact from '@/models/Contact'
import { ApiResponse, IContact } from '@/types'
import mongoose from 'mongoose'

// GET /api/contact/[id] - Get contact message by ID (Admin only)
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()

    const { id } = params

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid contact ID' },
        { status: 400 }
      )
    }

    const contact = await Contact.findById(id).lean()

    if (!contact) {
      return NextResponse.json(
        { success: false, error: 'Contact message not found' },
        { status: 404 }
      )
    }

    const response: ApiResponse<IContact> = {
      success: true,
      data: contact as unknown as IContact
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching contact message:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch contact message' },
      { status: 500 }
    )
  }
}

// PUT /api/contact/[id] - Update contact message status (Admin only)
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
        { success: false, error: 'Invalid contact ID' },
        { status: 400 }
      )
    }

    const { status } = body

    if (!status || !['new', 'read', 'replied'].includes(status)) {
      return NextResponse.json(
        { success: false, error: 'Valid status is required (new, read, replied)' },
        { status: 400 }
      )
    }

    const contact = await Contact.findByIdAndUpdate(
      id,
      { status },
      { new: true, runValidators: true }
    ).lean()

    if (!contact) {
      return NextResponse.json(
        { success: false, error: 'Contact message not found' },
        { status: 404 }
      )
    }

    const response: ApiResponse<IContact> = {
      success: true,
      data: contact as unknown as IContact,
      message: 'Contact message status updated successfully'
    }

    return NextResponse.json(response)
  } catch (error: any) {
    console.error('Error updating contact message:', error)
    
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, error: 'Failed to update contact message' },
      { status: 500 }
    )
  }
}

// DELETE /api/contact/[id] - Delete contact message by ID (Admin only)
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()

    const { id } = params

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid contact ID' },
        { status: 400 }
      )
    }

    const contact = await Contact.findByIdAndDelete(id).lean()

    if (!contact) {
      return NextResponse.json(
        { success: false, error: 'Contact message not found' },
        { status: 404 }
      )
    }

    const response: ApiResponse = {
      success: true,
      message: 'Contact message deleted successfully'
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error deleting contact message:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete contact message' },
      { status: 500 }
    )
  }
}