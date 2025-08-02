import { Mail, MapPin, Phone, Clock, Github, Linkedin, Twitter } from 'lucide-react'

export function ContactInfo() {
  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: 'your.email@example.com',
      href: 'mailto:your.email@example.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+1 (555) 123-4567',
      href: 'tel:+15551234567',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'San Francisco, CA',
      href: null,
    },
    {
      icon: Clock,
      label: 'Response Time',
      value: 'Within 24 hours',
      href: null,
    },
  ]

  const socialLinks = [
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/yourusername',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://linkedin.com/in/yourusername',
    },
    {
      icon: Twitter,
      label: 'Twitter',
      href: 'https://twitter.com/yourusername',
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Let's Connect
        </h2>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          I'm always open to discussing new opportunities, interesting projects, 
          or just having a chat about technology and development. Feel free to 
          reach out through any of the channels below.
        </p>
      </div>

      {/* Contact Methods */}
      <div className="space-y-4">
        {contactMethods.map((method) => {
          const Icon = method.icon
          const content = (
            <div className="flex items-center space-x-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                  <Icon size={24} className="text-primary-600 dark:text-primary-400" />
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  {method.label}
                </p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  {method.value}
                </p>
              </div>
            </div>
          )

          return method.href ? (
            <a
              key={method.label}
              href={method.href}
              className="block hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
            >
              {content}
            </a>
          ) : (
            <div key={method.label}>
              {content}
            </div>
          )
        })}
      </div>

      {/* Social Links */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Follow Me
        </h3>
        <div className="flex space-x-4">
          {socialLinks.map((social) => {
            const Icon = social.icon
            return (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
                aria-label={social.label}
              >
                <Icon size={20} />
              </a>
            )
          })}
        </div>
      </div>

      {/* Availability */}
      <div className="p-6 bg-primary-50 dark:bg-primary-900/20 rounded-lg border border-primary-200 dark:border-primary-800">
        <h3 className="text-lg font-semibold text-primary-900 dark:text-primary-100 mb-2">
          Currently Available
        </h3>
        <p className="text-primary-700 dark:text-primary-300">
          I'm currently available for freelance projects and full-time opportunities. 
          Let's discuss how we can work together!
        </p>
      </div>
    </div>
  )
}