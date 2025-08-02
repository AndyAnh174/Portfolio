import { generateStructuredData } from '@/lib/seo'

interface StructuredDataProps {
  type: string
  data: any
}

export function StructuredData({ type, data }: StructuredDataProps) {
  const structuredData = generateStructuredData(type, data)

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData, null, 2),
      }}
    />
  )
}

// Specific structured data components
export function PersonStructuredData(props: any) {
  return <StructuredData type="Person" data={props} />
}

export function WebSiteStructuredData(props: any) {
  return <StructuredData type="WebSite" data={props} />
}

export function BlogPostStructuredData(props: any) {
  return <StructuredData type="BlogPosting" data={props} />
}

export function ProjectStructuredData(props: any) {
  return <StructuredData type="CreativeWork" data={props} />
}

export function OrganizationStructuredData(props: any) {
  return <StructuredData type="Organization" data={props} />
}

export function BreadcrumbStructuredData(props: any) {
  return <StructuredData type="BreadcrumbList" data={props} />
}