import { Metadata } from 'next'
import { ContactForm } from '@/components/contact/form'
import { ContactInfo } from '@/components/contact/info'
import { generateMetadata as generateSEOMetadata } from '@/lib/seo'
import { Breadcrumb } from '@/components/seo/breadcrumb'

export const metadata: Metadata = generateSEOMetadata({
  title: 'Contact',
  description: 'Get in touch with me for project collaborations, freelance opportunities, or just to say hello. I\'m always excited to discuss new ideas and potential partnerships.',
  keywords: ['contact', 'hire', 'freelance', 'collaboration', 'project', 'consultation'],
  url: '/contact',
})

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Breadcrumb />
      </div>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary-50 to-blue-100 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Get In Touch
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Have a project in mind? Want to collaborate? Or just want to say hello? 
            I'd love to hear from you. Let's create something amazing together.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <ContactInfo />
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  )
}