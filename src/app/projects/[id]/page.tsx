import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ExternalLink, Github, Calendar, Tag } from 'lucide-react'
import connectDB from '@/lib/mongodb'
import Project from '@/models/Project'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'
import { Breadcrumb } from '@/components/seo/breadcrumb'
import { ProjectStructuredData } from '@/components/seo/structured-data'
import { IProject } from '@/types'

interface ProjectPageProps {
  params: { id: string }
}

async function getProject(id: string): Promise<IProject | null> {
  try {
    await connectDB()
    const project = await Project.findById(id).lean()
    return project ? JSON.parse(JSON.stringify(project)) : null
  } catch (error) {
    console.error('Error fetching project:', error)
    return null
  }
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = await getProject(params.id)
  
  if (!project) {
    return generateSEOMetadata({
      title: 'Project Not Found',
      description: 'The requested project could not be found.',
      noIndex: true,
    })
  }

  return generateSEOMetadata({
    title: project.title,
    description: project.description,
    keywords: [...project.techStack, 'project', 'portfolio', 'web development'],
    image: project.imageUrl,
    url: `/projects/${project._id}`,
    type: 'article',
    publishedTime: project.createdAt.toString(),
    modifiedTime: project.updatedAt.toString(),
  })
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProject(params.id)

  if (!project) {
    notFound()
  }

  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Projects', url: '/projects' },
    { name: project.title, url: `/projects/${project._id}` },
  ]

  return (
    <>
      <ProjectStructuredData {...project} />
      
      <div className="min-h-screen bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <Breadcrumb customItems={breadcrumbItems} />
        </div>

        {/* Back Button */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
          <Link
            href="/projects"
            className="inline-flex items-center text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 transition-colors"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Projects
          </Link>
        </div>

        <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          {/* Header */}
          <header className="mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                  {project.title}
                </h1>
                
                <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                  {project.description}
                </p>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 mb-8">
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
                    >
                      <ExternalLink size={20} className="mr-2" />
                      View Live Demo
                    </a>
                  )}
                  
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-6 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors font-medium"
                    >
                      <Github size={20} className="mr-2" />
                      View Source
                    </a>
                  )}
                </div>

                {/* Meta Info */}
                <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center">
                    <Calendar size={16} className="mr-2" />
                    <span>Created {new Date(project.createdAt).toLocaleDateString()}</span>
                  </div>
                  
                  {project.featured && (
                    <div className="flex items-center">
                      <Tag size={16} className="mr-2" />
                      <span className="bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-300 px-2 py-1 rounded-full text-xs font-medium">
                        Featured
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Project Image */}
              <div className="relative">
                <div className="aspect-video rounded-lg overflow-hidden shadow-2xl">
                  <Image
                    src={project.imageUrl}
                    alt={project.title}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </header>

          {/* Technology Stack */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Technology Stack
            </h2>
            <div className="flex flex-wrap gap-3">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-lg font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          {/* Project Details */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Project Overview
            </h2>
            <div className="prose prose-lg max-w-none text-gray-600 dark:text-gray-300">
              <p className="text-lg leading-relaxed">
                {project.description}
              </p>
            </div>
          </section>

          {/* Related Projects */}
          <section>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              More Projects
            </h2>
            <div className="text-center">
              <Link
                href="/projects"
                className="inline-flex items-center px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors font-medium"
              >
                View All Projects
              </Link>
            </div>
          </section>
        </article>
      </div>
    </>
  )
}