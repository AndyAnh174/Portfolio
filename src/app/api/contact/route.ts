import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Contact from '@/models/Contact'
import { ApiResponse, PaginatedResponse, IContact } from '@/types'
import { validateRequired, validateLength, isValidEmail } from '@/utils/validation'

// GET /api/contact - Get all contact messages (Admin only)
export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '20')
    const search = searchParams.get('search') || ''
    const status = searchParams.get('status') || ''
    const sort = searchParams.get('sort') || 'createdAt'
    const order = searchParams.get('order') || 'desc'

    // Build query
    const query: any = {}
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { subject: { $regex: search, $options: 'i' } },
        { message: { $regex: search, $options: 'i' } }
      ]
    }

    if (status) {
      query.status = status
    }

    // Calculate pagination
    const skip = (page - 1) * limit
    const sortOrder = order === 'desc' ? -1 : 1

    // Execute query
    const [contacts, total] = await Promise.all([
      Contact.find(query)
        .sort({ [sort]: sortOrder })
        .skip(skip)
        .limit(limit)
        .lean(),
      Contact.countDocuments(query)
    ])

    const totalPages = Math.ceil(total / limit)

    const response: PaginatedResponse<IContact> = {
      data: contacts as unknown as IContact[],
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
    console.error('Error fetching contact messages:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch contact messages' },
      { status: 500 }
    )
  }
}

// POST /api/contact - Submit contact form (Public)
export async function POST(request: NextRequest) {
  try {
    await connectDB()

    const body = await request.json()
    const { name, email, subject, message } = body

    // Validation
    const errors: string[] = []
    
    const nameError = validateRequired(name, 'Name')
    if (nameError) errors.push(nameError)
    else {
      const nameLengthError = validateLength(name, 2, 100, 'Name')
      if (nameLengthError) errors.push(nameLengthError)
    }

    const emailError = validateRequired(email, 'Email')
    if (emailError) errors.push(emailError)
    else if (!isValidEmail(email)) {
      errors.push('Please enter a valid email address')
    }

    const subjectError = validateRequired(subject, 'Subject')
    if (subjectError) errors.push(subjectError)
    else {
      const subjectLengthError = validateLength(subject, 5, 200, 'Subject')
      if (subjectLengthError) errors.push(subjectLengthError)
    }

    const messageError = validateRequired(message, 'Message')
    if (messageError) errors.push(messageError)
    else {
      const messageLengthError = validateLength(message, 10, 2000, 'Message')
      if (messageLengthError) errors.push(messageLengthError)
    }

    if (errors.length > 0) {
      return NextResponse.json(
        { success: false, error: errors.join(', ') },
        { status: 400 }
      )
    }

    // Rate limiting check (simple implementation)
    const recentContact = await Contact.findOne({
      email: email.toLowerCase(),
      createdAt: { $gte: new Date(Date.now() - 5 * 60 * 1000) } // 5 minutes
    })

    if (recentContact) {
      return NextResponse.json(
        { success: false, error: 'Please wait 5 minutes before sending another message' },
        { status: 429 }
      )
    }

    const contact = new Contact({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      subject: subject.trim(),
      message: message.trim(),
      status: 'new'
    })

    await contact.save()

    // TODO: Send email notification to admin
    // await sendEmailNotification(contact)

    const response: ApiResponse<IContact> = {
      success: true,
      data: contact,
      message: 'Thank you for your message! We will get back to you soon.'
    }

    return NextResponse.json(response, { status: 201 })
  } catch (error: any) {
    console.error('Error creating contact message:', error)
    
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: false, error: 'Failed to send message. Please try again.' },
      { status: 500 }
    )
  }
}