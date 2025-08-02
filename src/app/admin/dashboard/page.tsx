'use client'

import { useState, useEffect } from 'react'
import { 
  Folder, 
  BookOpen, 
  Award, 
  MessageSquare, 
  TrendingUp,
  Users,
  Eye,
  Calendar
} from 'lucide-react'

interface DashboardStats {
  overview: {
    totalProjects: number
    featuredProjects: number
    totalBlogPosts: number
    publishedBlogPosts: number
    draftBlogPosts: number
    totalContacts: number
    newContacts: number
    totalSkills: number
  }
  recentActivity: {
    recentBlogPosts: any[]
    recentContacts: any[]
  }
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/dashboard/stats')
      if (response.ok) {
        const data = await response.json()
        setStats(data.data)
      }
    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow animate-pulse">
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
              <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  const statCards = [
    {
      title: 'Total Projects',
      value: stats?.overview.totalProjects || 0,
      subtitle: `${stats?.overview.featuredProjects || 0} featured`,
      icon: Folder,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100 dark:bg-blue-900',
    },
    {
      title: 'Blog Posts',
      value: stats?.overview.totalBlogPosts || 0,
      subtitle: `${stats?.overview.publishedBlogPosts || 0} published, ${stats?.overview.draftBlogPosts || 0} drafts`,
      icon: BookOpen,
      color: 'text-green-600',
      bgColor: 'bg-green-100 dark:bg-green-900',
    },
    {
      title: 'Skills',
      value: stats?.overview.totalSkills || 0,
      subtitle: 'Technical skills',
      icon: Award,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100 dark:bg-purple-900',
    },
    {
      title: 'Messages',
      value: stats?.overview.totalContacts || 0,
      subtitle: `${stats?.overview.newContacts || 0} new`,
      icon: MessageSquare,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100 dark:bg-orange-900',
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Last updated: {new Date().toLocaleString()}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card) => {
          const Icon = card.icon
          return (
            <div key={card.title} className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
              <div className="flex items-center">
                <div className={`p-3 rounded-lg ${card.bgColor}`}>
                  <Icon size={24} className={card.color} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {card.title}
                  </p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    {card.value}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {card.subtitle}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Blog Posts */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Recent Blog Posts
          </h2>
          <div className="space-y-3">
            {stats?.recentActivity.recentBlogPosts?.length ? (
              stats.recentActivity.recentBlogPosts.map((post: any) => (
                <div key={post._id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {post.title}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {post.status} • {new Date(post.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    post.status === 'published' 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
                      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
                  }`}>
                    {post.status}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-gray-500 dark:text-gray-400 text-center py-4">
                No blog posts yet
              </p>
            )}
          </div>
        </div>

        {/* Recent Contacts */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Recent Messages
          </h2>
          <div className="space-y-3">
            {stats?.recentActivity.recentContacts?.length ? (
              stats.recentActivity.recentContacts.map((contact: any) => (
                <div key={contact._id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      {contact.name}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {contact.subject}
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500">
                      {new Date(contact.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    contact.status === 'new' 
                      ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
                      : contact.status === 'read'
                      ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
                      : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
                  }`}>
                    {contact.status}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-gray-500 dark:text-gray-400 text-center py-4">
                No messages yet
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <a
            href="/admin/projects"
            className="flex flex-col items-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
          >
                            <Folder size={24} className="text-blue-600 mb-2" />
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              Add Project
            </span>
          </a>
          <a
            href="/admin/blog"
            className="flex flex-col items-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
          >
            <BookOpen size={24} className="text-green-600 mb-2" />
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              Write Post
            </span>
          </a>
          <a
            href="/admin/skills"
            className="flex flex-col items-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors"
          >
            <Award size={24} className="text-purple-600 mb-2" />
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              Add Skill
            </span>
          </a>
          <a
            href="/api-docs"
            target="_blank"
            className="flex flex-col items-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg hover:bg-orange-100 dark:hover:bg-orange-900/30 transition-colors"
          >
            <Eye size={24} className="text-orange-600 mb-2" />
            <span className="text-sm font-medium text-gray-900 dark:text-white">
              API Docs
            </span>
          </a>
        </div>
      </div>
    </div>
  )
}