'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronRight, Home } from 'lucide-react'
import { generateBreadcrumbs } from '@/lib/seo'
import { BreadcrumbStructuredData } from './structured-data'

interface BreadcrumbProps {
  customItems?: Array<{ name: string; url: string }>
  className?: string
}

export function Breadcrumb({ customItems, className = '' }: BreadcrumbProps) {
  const pathname = usePathname()
  
  // Don't show breadcrumbs on home page or admin pages
  if (pathname === '/' || pathname.startsWith('/admin')) {
    return null
  }

  const breadcrumbs = customItems || generateBreadcrumbs(pathname)

  return (
    <>
      <BreadcrumbStructuredData items={breadcrumbs} />
      <nav 
        aria-label="Breadcrumb" 
        className={`flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 ${className}`}
      >
        <ol className="flex items-center space-x-2">
          {breadcrumbs.map((item, index) => (
            <li key={item.url} className="flex items-center">
              {index > 0 && (
                <ChevronRight size={16} className="mx-2 text-gray-400" />
              )}
              
              {index === 0 ? (
                <Link
                  href={item.url}
                  className="flex items-center hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  <Home size={16} className="mr-1" />
                  <span className="sr-only">{item.name}</span>
                </Link>
              ) : index === breadcrumbs.length - 1 ? (
                <span 
                  className="text-gray-900 dark:text-white font-medium"
                  aria-current="page"
                >
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.url}
                  className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  )
}