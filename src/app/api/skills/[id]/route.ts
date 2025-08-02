import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Skill from '@/models/Skill'
import { ApiResponse, ISkill } from '@/types'
import mongoose from 'mongoose'

// GET /api/skills/[id] - Get skill by ID
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()

    const { id } = params

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid skill ID' },
        { status: 400 }
      )
    }

    const skill = await Skill.findById(id).lean()

    if (!skill) {
      return NextResponse.json(
        { success: false, error: 'Skill not found' },
        { status: 404 }
      )
    }

    const response: ApiResponse<ISkill> = {
      success: true,
      data: skill as unknown as ISkill
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching skill:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch skill' },
      { status: 500 }
    )
  }
}

// PUT /api/skills/[id] - Update skill by ID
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
        { success: false, error: 'Invalid skill ID' },
        { status: 400 }
      )
    }

    const {
      name,
      level,
      category,
      description,
      yearsOfExperience
    } = body

    const updateData: any = {}
    
    if (name !== undefined) updateData.name = name
    if (level !== undefined) updateData.level = level
    if (category !== undefined) updateData.category = category
    if (description !== undefined) updateData.description = description
    if (yearsOfExperience !== undefined) updateData.yearsOfExperience = yearsOfExperience

    // Check for duplicate if name or category is being updated
    if (name || category) {
      const existingSkill = await Skill.findOne({
        _id: { $ne: id },
        name: { $regex: new RegExp(`^${name || ''}$`, 'i') },
        category: { $regex: new RegExp(`^${category || ''}$`, 'i') }
      })

      if (existingSkill) {
        return NextResponse.json(
          { success: false, error: 'Skill already exists in this category' },
          { status: 400 }
        )
      }
    }

    const skill = await Skill.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    ).lean()

    if (!skill) {
      return NextResponse.json(
        { success: false, error: 'Skill not found' },
        { status: 404 }
      )
    }

    const response: ApiResponse<ISkill> = {
      success: true,
      data: skill as unknown as ISkill,
      message: 'Skill updated successfully'
    }

    return NextResponse.json(response)
  } catch (error: any) {
    console.error('Error updating skill:', error)
    
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, error: 'Failed to update skill' },
      { status: 500 }
    )
  }
}

// DELETE /api/skills/[id] - Delete skill by ID
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB()

    const { id } = params

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: 'Invalid skill ID' },
        { status: 400 }
      )
    }

    const skill = await Skill.findByIdAndDelete(id).lean()

    if (!skill) {
      return NextResponse.json(
        { success: false, error: 'Skill not found' },
        { status: 404 }
      )
    }

    const response: ApiResponse = {
      success: true,
      message: 'Skill deleted successfully'
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error deleting skill:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete skill' },
      { status: 500 }
    )
  }
}