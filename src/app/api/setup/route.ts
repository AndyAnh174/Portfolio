import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import User from '@/models/User'
import { ApiResponse } from '@/types'

// POST /api/setup - Create initial admin user
export async function POST(request: NextRequest) {
  try {
    await connectDB()

    // Check if any admin user already exists
    const existingAdmin = await User.findOne({ role: 'admin' })
    
    if (existingAdmin) {
      return NextResponse.json(
        { success: false, error: 'Admin user already exists' },
        { status: 400 }
      )
    }

    const body = await request.json()
    const { email, password, name } = body

    // Validation
    if (!email || !password || !name) {
      return NextResponse.json(
        { success: false, error: 'Email, password, and name are required' },
        { status: 400 }
      )
    }

    if (password.length < 6) {
      return NextResponse.json(
        { success: false, error: 'Password must be at least 6 characters long' },
        { status: 400 }
      )
    }

    // Create admin user
    const adminUser = new User({
      email,
      password,
      name,
      role: 'admin'
    })

    await adminUser.save()

    const response: ApiResponse = {
      success: true,
      message: 'Admin user created successfully'
    }

    return NextResponse.json(response, { status: 201 })
  } catch (error: any) {
    console.error('Error creating admin user:', error)
    
    if (error.code === 11000) {
      return NextResponse.json(
        { success: false, error: 'Email already exists' },
        { status: 400 }
      )
    }

    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, error: 'Failed to create admin user' },
      { status: 500 }
    )
  }
}

// GET /api/setup - Check if setup is needed
export async function GET() {
  try {
    await connectDB()

    const adminExists = await User.findOne({ role: 'admin' })
    
    return NextResponse.json({
      success: true,
      data: {
        setupRequired: !adminExists
      }
    })
  } catch (error) {
    console.error('Error checking setup status:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to check setup status' },
      { status: 500 }
    )
  }
}