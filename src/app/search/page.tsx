'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Search, Calendar, Clock, Tag, ExternalLink, Github } from 'lucide-react'
import { Breadcrumb } from '@/components/seo/breadcrumb'
import { IBlogPost, IProject } from '@/types'

interface SearchResult {
  type: 'blog' | 'project'
  data: IBlogPost | IProject
  score: number
}

export default function SearchPage() {
  const searchParams = useSearchParams()
  const query = searchParams.get('q') || ''
  
  const [searchTerm, setSearchTerm] = useState(query)
  const [results, setResults] = useState<SearchResult[]>([])
  const [loading, setLoading] = useState(false)
  const [totalResults, setTotalResults] = useState(0)

  useEffect(() => {
    if (query) {
      performSearch(query)
    }
  }, [query])

  const performSearch = async (term: string) => {
    if (!term.trim()) {
      setResults([])
      setTotalResults(0)
      return
    }

    setLoading(true)
    try {
      // Search blog posts
      const blogResponse = await fetch(`/api/blog?search=${encodeURIComponent(term)}&status=published&limit=20`)
      const blogData = await blogResponse.json()
      const blogResults: SearchResult[] = (blogData.data || []).map((post: IBlogPost) => ({
        type: 'blog' as const,
        data: post,
        score: calculateRelevanceScore(term, post.title, post.excerpt, post.tags)
      }))

      // Search projects
      const projectResponse = await fetch(`/api/projects?search=${encodeURIComponent(term)}&status=active&limit=20`)
      const projectData = await projectResponse.json()
      const projectResults: SearchResult[] = (projectData.data || []).map((project: IProject) => ({
        type: 'project' as const,
        data: project,
        score: calculateRelevanceScore(term, project.title, project.description, project.techStack)
      }))

      // Combine and sort by relevance
      const allResults = [...blogResults, ...projectResults]
        .sort((a, b) => b.score - a.score)
        .slice(0, 50) // Limit to top 50 results

      setResults(allResults)
      setTotalResults(allResults.length)
    } catch (error) {
      console.error('Search error:', error)
      setResults([])
      setTotalResults(0)
    } finally {
      setLoading(false)
    }
  }

  const calculateRelevanceScore = (
    searchTerm: string, 
    title: string, 
    description: string, 
    tags: string[]
  ): number => {
    const term = searchTerm.toLowerCase()
    const titleLower = title.toLowerCase()
    const descLower = description.toLowerCase()
    const tagsLower = tags.map(tag => tag.toLowerCase())

    let score = 0

    // Exact title match gets highest score
    if (titleLower === term) score += 100
    else if (titleLower.includes(term)) score += 50

    // Description match
    if (descLower.includes(term)) score += 20

    // Tag matches
    tagsLower.forEach(tag => {
      if (tag === term) score += 30
      else if (tag.includes(term)) score += 15
    })

    // Word boundary matches get bonus
    const wordBoundaryRegex = new RegExp(`\\b${term}\\b`, 'i')
    if (wordBoundaryRegex.test(title)) score += 25
    if (wordBoundaryRegex.test(description)) score += 10

    return score
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchTerm.trim()) {
      const url = new URL(window.location.href)
      url.searchParams.set('q', searchTerm.trim())
      window.history.pushState({}, '', url.toString())
      performSearch(searchTerm.trim())
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    })
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Breadcrumb />
      </div>

      {/* Search Header */}
      <section className="py-12 bg-gradient-to-br from-primary-50 to-blue-100 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-8 text-center">
            Search
          </h1>
          
          <form onSubmit={handleSearch} className="relative">
            <div className="relative">
              <Search size={24} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search blog posts and projects..."
                className="w-full pl-12 pr-4 py-4 text-lg border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 shadow-lg"
              />
            </div>
            <button
              type="submit"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Search Results */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results Summary */}
          {(query || searchTerm) && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                Search Results
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                {loading ? (
                  'Searching...'
                ) : totalResults > 0 ? (
                  <>Found {totalResults} result{totalResults !== 1 ? 's' : ''} for "{query || searchTerm}"</>
                ) : query || searchTerm ? (
                  <>No results found for "{query || searchTerm}"</>
                ) : (
                  'Enter a search term to find blog posts and projects'
                )}
              </p>
            </div>
          )}

          {/* Loading State */}
          {loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden animate-pulse">
                  <div className="h-48 bg-gray-200 dark:bg-gray-700"></div>
                  <div className="p-6">
                    <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full mb-4"></div>
                    <div className="flex space-x-2">
                      <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-16"></div>
                      <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-20"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Results Grid */}
          {!loading && results.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.map((result, index) => (
                <div key={`${result.type}-${result.data._id}`} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  {/* Type Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      result.type === 'blog' 
                        ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
                        : 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
                    }`}>
                      {result.type === 'blog' ? 'Blog Post' : 'Project'}
                    </span>
                  </div>

                  {/* Image */}
                  {result.data.imageUrl && (
                    <div className="relative h-48">
                      <Image
                        src={result.data.imageUrl}
                        alt={result.data.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  )}
                  
                  <div className="p-6">
                    {/* Meta Info */}
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 mb-3">
                      {result.type === 'blog' ? (
                        <>
                          <Calendar size={16} className="mr-1" />
                          <span>{formatDate((result.data as IBlogPost).publishedAt?.toString() || result.data.createdAt.toString())}</span>
                          <span className="mx-2">•</span>
                          <Clock size={16} className="mr-1" />
                          <span>{(result.data as IBlogPost).readTime} min read</span>
                        </>
                      ) : (
                        <>
                          <Calendar size={16} className="mr-1" />
                          <span>{formatDate(result.data.createdAt.toString())}</span>
                        </>
                      )}
                    </div>
                    
                    {/* Title */}
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2">
                      <Link 
                        href={result.type === 'blog' ? `/blog/${(result.data as IBlogPost).slug}` : `/projects/${result.data._id}`}
                        className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                      >
                        {result.data.title}
                      </Link>
                    </h3>
                    
                    {/* Description */}
                    <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                      {result.type === 'blog' 
                        ? (result.data as IBlogPost).excerpt 
                        : (result.data as IProject).description
                      }
                    </p>
                    
                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {(result.type === 'blog' 
                        ? (result.data as IBlogPost).tags 
                        : (result.data as IProject).techStack
                      ).slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-xs rounded-full"
                        >
                          <Tag size={12} className="mr-1" />
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    {/* Actions */}
                    <div className="flex items-center justify-between">
                      <Link
                        href={result.type === 'blog' ? `/blog/${(result.data as IBlogPost).slug}` : `/projects/${result.data._id}`}
                        className="text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium text-sm transition-colors"
                      >
                        {result.type === 'blog' ? 'Read More' : 'View Project'} →
                      </Link>
                      
                      {result.type === 'project' && (
                        <div className="flex space-x-2">
                          {(result.data as IProject).demoUrl && (
                            <a
                              href={(result.data as IProject).demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                            >
                              <ExternalLink size={16} />
                            </a>
                          )}
                          {(result.data as IProject).githubUrl && (
                            <a
                              href={(result.data as IProject).githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                            >
                              <Github size={16} />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* No Results */}
          {!loading && (query || searchTerm) && results.length === 0 && (
            <div className="text-center py-12">
              <div className="max-w-md mx-auto">
                <Search size={64} className="mx-auto text-gray-400 mb-4" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  No results found
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Try adjusting your search terms or browse our content:
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link
                    href="/blog"
                    className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
                  >
                    Browse Blog
                  </Link>
                  <Link
                    href="/projects"
                    className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors font-medium"
                  >
                    View Projects
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}