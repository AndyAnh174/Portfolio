// API Testing Script for Portfolio & Blog Platform
// Run with: node test-api.js

const BASE_URL = 'http://localhost:3000'

// Test data
const testProject = {
  title: 'Portfolio Website',
  description: 'A modern portfolio website built with Next.js, TypeScript, and TailwindCSS. Features include dark mode, responsive design, blog system, and admin dashboard.',
  excerpt: 'Modern portfolio website with blog and admin dashboard',
  imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
  githubUrl: 'https://github.com/username/portfolio',
  demoUrl: 'https://portfolio.example.com',
  techStack: ['Next.js', 'TypeScript', 'TailwindCSS', 'MongoDB', 'Docker'],
  featured: true
}

const testBlogPost = {
  title: 'Getting Started with Next.js 14',
  content: `# Getting Started with Next.js 14

Next.js 14 brings exciting new features and improvements to the React framework. In this post, we'll explore the key features and how to get started.

## App Router

The App Router is now stable and provides a new way to structure your Next.js applications with improved performance and developer experience.

## Server Components

Server Components allow you to render components on the server, reducing the JavaScript bundle size and improving performance.

## Conclusion

Next.js 14 is a significant update that brings many improvements to the developer experience and application performance.`,
  excerpt: 'Explore the new features and improvements in Next.js 14, including the App Router and Server Components.',
  tags: ['nextjs', 'react', 'web-development', 'javascript'],
  imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&h=600&fit=crop',
  status: 'published'
}

const testSkill = {
  name: 'React',
  level: 'advanced',
  category: 'Frontend',
  description: 'Building modern user interfaces with React hooks, context, and state management',
  yearsOfExperience: 4
}

const testExperience = {
  company: 'Tech Solutions Inc.',
  position: 'Senior Full Stack Developer',
  description: 'Led development of multiple web applications using React, Node.js, and cloud technologies. Mentored junior developers and implemented best practices for code quality and testing.',
  startDate: '2022-01-01',
  endDate: null,
  current: true,
  location: 'San Francisco, CA',
  skills: ['React', 'Node.js', 'TypeScript', 'AWS', 'MongoDB']
}

const testEducation = {
  institution: 'University of Technology',
  degree: 'Bachelor of Science',
  field: 'Computer Science',
  description: 'Focused on software engineering, algorithms, and web technologies',
  startDate: '2018-09-01',
  endDate: '2022-05-01',
  current: false,
  gpa: 3.8
}

const testCertification = {
  name: 'AWS Certified Developer',
  issuer: 'Amazon Web Services',
  issueDate: '2023-06-01',
  expiryDate: '2026-06-01',
  credentialId: 'AWS-DEV-2023-001',
  url: 'https://aws.amazon.com/certification/',
  description: 'Validates expertise in developing applications on AWS platform'
}

const testContact = {
  name: 'John Doe',
  email: 'john.doe@example.com',
  subject: 'Project Collaboration',
  message: 'Hi! I would like to discuss a potential collaboration on a web development project. Please let me know if you are available for a call.'
}

// Helper function to make API requests
async function apiRequest(endpoint, method = 'GET', data = null) {
  const url = `${BASE_URL}${endpoint}`
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
    },
  }

  if (data) {
    options.body = JSON.stringify(data)
  }

  try {
    const response = await fetch(url, options)
    const result = await response.json()
    
    console.log(`\n${method} ${endpoint}`)
    console.log(`Status: ${response.status}`)
    console.log('Response:', JSON.stringify(result, null, 2))
    
    return { response, result }
  } catch (error) {
    console.error(`Error with ${method} ${endpoint}:`, error.message)
    return { error }
  }
}

// Test functions
async function testProjects() {
  console.log('\n=== TESTING PROJECTS API ===')
  
  // Create project
  const { result: createResult } = await apiRequest('/api/projects', 'POST', testProject)
  const projectId = createResult?.data?._id
  
  // Get all projects
  await apiRequest('/api/projects')
  
  // Get featured projects
  await apiRequest('/api/projects?featured=true')
  
  if (projectId) {
    // Get single project
    await apiRequest(`/api/projects/${projectId}`)
    
    // Update project
    await apiRequest(`/api/projects/${projectId}`, 'PUT', { featured: false })
    
    // Delete project
    await apiRequest(`/api/projects/${projectId}`, 'DELETE')
  }
}

async function testBlog() {
  console.log('\n=== TESTING BLOG API ===')
  
  // Create blog post
  const { result: createResult } = await apiRequest('/api/blog', 'POST', testBlogPost)
  const slug = createResult?.data?.slug
  
  // Get all blog posts
  await apiRequest('/api/blog')
  
  // Get published posts
  await apiRequest('/api/blog?status=published')
  
  // Get blog tags
  await apiRequest('/api/blog/tags')
  
  if (slug) {
    // Get single blog post
    await apiRequest(`/api/blog/${slug}`)
    
    // Update blog post
    await apiRequest(`/api/blog/${slug}`, 'PUT', { status: 'draft' })
    
    // Delete blog post
    await apiRequest(`/api/blog/${slug}`, 'DELETE')
  }
}

async function testSkills() {
  console.log('\n=== TESTING SKILLS API ===')
  
  // Create skill
  const { result: createResult } = await apiRequest('/api/skills', 'POST', testSkill)
  const skillId = createResult?.data?._id
  
  // Get all skills
  await apiRequest('/api/skills')
  
  // Get skill categories
  await apiRequest('/api/skills/categories')
  
  if (skillId) {
    // Get single skill
    await apiRequest(`/api/skills/${skillId}`)
    
    // Update skill
    await apiRequest(`/api/skills/${skillId}`, 'PUT', { level: 'expert' })
    
    // Delete skill
    await apiRequest(`/api/skills/${skillId}`, 'DELETE')
  }
}

async function testExperience() {
  console.log('\n=== TESTING EXPERIENCE API ===')
  
  // Create experience
  const { result: createResult } = await apiRequest('/api/experience', 'POST', testExperience)
  const experienceId = createResult?.data?._id
  
  // Get all experiences
  await apiRequest('/api/experience')
  
  if (experienceId) {
    // Get single experience
    await apiRequest(`/api/experience/${experienceId}`)
    
    // Update experience
    await apiRequest(`/api/experience/${experienceId}`, 'PUT', { current: false, endDate: '2023-12-31' })
    
    // Delete experience
    await apiRequest(`/api/experience/${experienceId}`, 'DELETE')
  }
}

async function testEducation() {
  console.log('\n=== TESTING EDUCATION API ===')
  
  // Create education
  const { result: createResult } = await apiRequest('/api/education', 'POST', testEducation)
  const educationId = createResult?.data?._id
  
  // Get all education records
  await apiRequest('/api/education')
  
  if (educationId) {
    // Get single education
    await apiRequest(`/api/education/${educationId}`)
    
    // Update education
    await apiRequest(`/api/education/${educationId}`, 'PUT', { gpa: 3.9 })
    
    // Delete education
    await apiRequest(`/api/education/${educationId}`, 'DELETE')
  }
}

async function testCertifications() {
  console.log('\n=== TESTING CERTIFICATIONS API ===')
  
  // Create certification
  const { result: createResult } = await apiRequest('/api/certifications', 'POST', testCertification)
  const certificationId = createResult?.data?._id
  
  // Get all certifications
  await apiRequest('/api/certifications')
  
  if (certificationId) {
    // Get single certification
    await apiRequest(`/api/certifications/${certificationId}`)
    
    // Update certification
    await apiRequest(`/api/certifications/${certificationId}`, 'PUT', { 
      description: 'Updated: Validates expertise in developing and deploying applications on AWS platform' 
    })
    
    // Delete certification
    await apiRequest(`/api/certifications/${certificationId}`, 'DELETE')
  }
}

async function testContact() {
  console.log('\n=== TESTING CONTACT API ===')
  
  // Submit contact form
  const { result: createResult } = await apiRequest('/api/contact', 'POST', testContact)
  const contactId = createResult?.data?._id
  
  // Get all contacts (admin endpoint)
  await apiRequest('/api/contact')
  
  if (contactId) {
    // Get single contact
    await apiRequest(`/api/contact/${contactId}`)
    
    // Update contact status
    await apiRequest(`/api/contact/${contactId}`, 'PUT', { status: 'read' })
    
    // Delete contact
    await apiRequest(`/api/contact/${contactId}`, 'DELETE')
  }
}

async function testDashboard() {
  console.log('\n=== TESTING DASHBOARD API ===')
  
  // Get dashboard stats
  await apiRequest('/api/dashboard/stats')
}

async function testSetup() {
  console.log('\n=== TESTING SETUP API ===')
  
  // Check setup status
  await apiRequest('/api/setup')
  
  // Create admin user (will fail if already exists)
  await apiRequest('/api/setup', 'POST', {
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'admin123'
  })
}

// Main test runner
async function runTests() {
  console.log('🚀 Starting API Tests...')
  console.log(`Base URL: ${BASE_URL}`)
  
  try {
    await testSetup()
    await testProjects()
    await testBlog()
    await testSkills()
    await testExperience()
    await testEducation()
    await testCertifications()
    await testContact()
    await testDashboard()
    
    console.log('\n✅ All tests completed!')
    console.log('\n📚 API Documentation available at: http://localhost:3000/api-docs')
  } catch (error) {
    console.error('\n❌ Test failed:', error.message)
  }
}

// Run tests if this file is executed directly
if (require.main === module) {
  runTests()
}

module.exports = {
  runTests,
  testProject,
  testBlogPost,
  testSkill,
  testExperience,
  testEducation,
  testCertification,
  testContact
}