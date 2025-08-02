'use client'

import { useState, useEffect } from 'react'
import { Calendar, GraduationCap } from 'lucide-react'
import { IEducation } from '@/types'

export function AboutEducation() {
  const [educations, setEducations] = useState<IEducation[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchEducations()
  }, [])

  const fetchEducations = async () => {
    try {
      const response = await fetch('/api/education?sort=startDate&order=desc')
      if (response.ok) {
        const data = await response.json()
        setEducations(data.data || [])
      }
    } catch (error) {
      console.error('Error fetching educations:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short'
    })
  }

  if (loading) {
    return (
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Education
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2].map((i) => (
              <div key={i} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 animate-pulse">
                <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mb-4"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Education
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            My academic background and formal education
          </p>
        </div>

        {educations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {educations.map((education) => (
              <div key={education._id} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                      <GraduationCap size={24} className="text-primary-600 dark:text-primary-400" />
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                      {education.degree}
                    </h3>
                    <p className="text-primary-600 dark:text-primary-400 font-medium mb-1">
                      {education.field}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400 mb-2">
                      {education.institution}
                    </p>
                    
                    <div className="flex items-center text-gray-500 dark:text-gray-400 text-sm mb-3">
                      <Calendar size={16} className="mr-1" />
                      <span>
                        {formatDate(education.startDate.toString())} - {' '}
                        {education.current ? 'Present' : formatDate(education.endDate!.toString())}
                      </span>
                    </div>

                    {education.gpa && (
                      <div className="mb-3">
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          GPA: <span className="font-medium">{education.gpa}/4.0</span>
                        </span>
                      </div>
                    )}

                    {education.description && (
                      <p className="text-gray-600 dark:text-gray-300 text-sm">
                        {education.description}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">
              No education data available.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}