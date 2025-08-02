import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Project from '@/models/Project'
import BlogPost from '@/models/BlogPost'
import Contact from '@/models/Contact'
import Skill from '@/models/Skill'
import Experience from '@/models/Experience'
import Education from '@/models/Education'
import Certification from '@/models/Certification'
import { ApiResponse } from '@/types'

// GET /api/dashboard/stats - Get dashboard statistics (Admin only)
export async function GET(request: NextRequest) {
  try {
    await connectDB()

    // Get counts for all content types
    const [
      totalProjects,
      featuredProjects,
      totalBlogPosts,
      publishedBlogPosts,
      draftBlogPosts,
      totalContacts,
      newContacts,
      totalSkills,
      totalExperiences,
      currentExperiences,
      totalEducations,
      currentEducations,
      totalCertifications,
      expiredCertifications
    ] = await Promise.all([
      Project.countDocuments({ status: 'active' }),
      Project.countDocuments({ status: 'active', featured: true }),
      BlogPost.countDocuments(),
      BlogPost.countDocuments({ status: 'published' }),
      BlogPost.countDocuments({ status: 'draft' }),
      Contact.countDocuments(),
      Contact.countDocuments({ status: 'new' }),
      Skill.countDocuments(),
      Experience.countDocuments(),
      Experience.countDocuments({ current: true }),
      Education.countDocuments(),
      Education.countDocuments({ current: true }),
      Certification.countDocuments(),
      Certification.countDocuments({ expiryDate: { $lt: new Date() } })
    ])

    // Get recent blog posts
    const recentBlogPosts = await BlogPost.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('title slug status createdAt publishedAt')
      .lean()

    // Get recent contacts
    const recentContacts = await Contact.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('name email subject status createdAt')
      .lean()

    // Get skill categories breakdown
    const skillCategories = await Skill.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          category: '$_id',
          count: 1,
          _id: 0
        }
      },
      { $sort: { count: -1 } }
    ])

    // Get blog posts by month (last 6 months)
    const sixMonthsAgo = new Date()
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6)

    const blogPostsByMonth = await BlogPost.aggregate([
      {
        $match: {
          createdAt: { $gte: sixMonthsAgo },
          status: 'published'
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          month: {
            $concat: [
              { $toString: '$_id.year' },
              '-',
              { $toString: '$_id.month' }
            ]
          },
          count: 1,
          _id: 0
        }
      },
      { $sort: { month: 1 } }
    ])

    const stats = {
      overview: {
        totalProjects,
        featuredProjects,
        totalBlogPosts,
        publishedBlogPosts,
        draftBlogPosts,
        totalContacts,
        newContacts,
        totalSkills,
        totalExperiences,
        currentExperiences,
        totalEducations,
        currentEducations,
        totalCertifications,
        expiredCertifications
      },
      recentActivity: {
        recentBlogPosts,
        recentContacts
      },
      charts: {
        skillCategories,
        blogPostsByMonth
      }
    }

    const response: ApiResponse = {
      success: true,
      data: stats
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error fetching dashboard stats:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch dashboard statistics' },
      { status: 500 }
    )
  }
}