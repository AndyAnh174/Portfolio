import { Download, MapPin, Calendar, Mail } from 'lucide-react'

export function AboutHero() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary-50 to-blue-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                About Me
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
                Passionate Full Stack Developer with a love for creating innovative solutions
              </p>
            </div>

            <div className="prose prose-lg text-gray-600 dark:text-gray-300 max-w-none">
              <p>
                Hello! I'm a dedicated full-stack developer with over 5 years of experience 
                building web applications and digital solutions. I specialize in modern 
                JavaScript frameworks, cloud technologies, and creating user-centric experiences.
              </p>
              <p>
                My journey in tech started with a curiosity about how websites work, and it has 
                evolved into a passion for solving complex problems through code. I believe in 
                writing clean, maintainable code and staying up-to-date with the latest industry trends.
              </p>
              <p>
                When I'm not coding, you can find me contributing to open-source projects, 
                writing technical blog posts, or exploring new technologies. I'm always eager 
                to learn and share knowledge with the developer community.
              </p>
            </div>

            {/* Quick Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
              <div className="flex items-center space-x-3">
                <MapPin size={20} className="text-primary-600 dark:text-primary-400" />
                <span className="text-gray-700 dark:text-gray-300">San Francisco, CA</span>
              </div>
              <div className="flex items-center space-x-3">
                <Calendar size={20} className="text-primary-600 dark:text-primary-400" />
                <span className="text-gray-700 dark:text-gray-300">5+ Years Experience</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={20} className="text-primary-600 dark:text-primary-400" />
                <span className="text-gray-700 dark:text-gray-300">Available for hire</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center justify-center px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
              >
                <Download size={20} className="mr-2" />
                Download Resume
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-6 py-3 border-2 border-primary-600 text-primary-600 dark:text-primary-400 rounded-lg hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors font-medium"
              >
                Get In Touch
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative w-full max-w-md mx-auto">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary-400 to-blue-500 p-1">
                <div className="w-full h-full rounded-2xl bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                  <span className="text-6xl font-bold text-gray-600 dark:text-gray-300">
                    YN
                  </span>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-3">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary-600 dark:text-primary-400">5+</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Years</div>
                </div>
              </div>
              
              <div className="absolute -bottom-4 -left-4 bg-white dark:bg-gray-800 rounded-lg shadow-lg p-3">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">50+</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Projects</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}