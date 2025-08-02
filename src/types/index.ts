import { Document } from 'mongoose'

// User Types
export interface IUser extends Document {
  _id: string
  email: string
  password: string
  name: string
  role: 'admin' | 'user'
  avatar?: string
  createdAt: Date
  updatedAt: Date
}

// Project Types
export interface IProject extends Document {
  _id: string
  title: string
  description: string
  excerpt: string
  imageUrl: string
  githubUrl?: string
  demoUrl?: string
  techStack: string[]
  featured: boolean
  status: 'active' | 'inactive'
  createdAt: Date
  updatedAt: Date
}

// Blog Post Types
export interface IBlogPost extends Document {
  _id: string
  title: string
  slug: string
  content: string
  excerpt: string
  tags: string[]
  imageUrl?: string
  status: 'draft' | 'published'
  publishedAt?: Date
  readTime: number
  createdAt: Date
  updatedAt: Date
}

// Experience Types
export interface IExperience extends Document {
  _id: string
  company: string
  position: string
  description: string
  startDate: Date
  endDate?: Date
  current: boolean
  url?: string
  location: string
  skills: string[]
  createdAt: Date
  updatedAt: Date
}

// Education Types
export interface IEducation extends Document {
  _id: string
  institution: string
  degree: string
  field: string
  description?: string
  startDate: Date
  endDate?: Date
  current: boolean
  gpa?: number
  createdAt: Date
  updatedAt: Date
}

// Skill Types
export interface ISkill extends Document {
  _id: string
  name: string
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert'
  category: string
  description?: string
  yearsOfExperience: number
  createdAt: Date
  updatedAt: Date
}

// Certification Types
export interface ICertification extends Document {
  _id: string
  name: string
  issuer: string
  issueDate: Date
  expiryDate?: Date
  credentialId?: string
  url?: string
  description?: string
  createdAt: Date
  updatedAt: Date
}

// Contact Types
export interface IContact extends Document {
  _id: string
  name: string
  email: string
  subject: string
  message: string
  status: 'new' | 'read' | 'replied'
  createdAt: Date
  updatedAt: Date
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

// Pagination Types
export interface PaginationParams {
  page?: number
  limit?: number
  search?: string
  sort?: string
  order?: 'asc' | 'desc'
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    pages: number
    hasNext: boolean
    hasPrev: boolean
  }
}