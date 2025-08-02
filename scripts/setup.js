#!/usr/bin/env node

const fs = require('fs')
const path = require('path')
const { execSync } = require('child_process')
const readline = require('readline')

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
})

function question(query) {
  return new Promise(resolve => rl.question(query, resolve))
}

async function setup() {
  console.log('🚀 Portfolio & Blog Platform Setup')
  console.log('=====================================\n')

  try {
    // Check if .env.local exists
    const envPath = path.join(process.cwd(), '.env.local')
    const envExamplePath = path.join(process.cwd(), '.env.example')
    
    if (!fs.existsSync(envPath)) {
      console.log('📝 Creating environment file...')
      if (fs.existsSync(envExamplePath)) {
        fs.copyFileSync(envExamplePath, envPath)
        console.log('✅ Created .env.local from .env.example')
      } else {
        console.log('❌ .env.example not found')
        process.exit(1)
      }
    }

    // Collect user information
    console.log('\n📋 Please provide your information:')
    
    const siteName = await question('Site Name (Portfolio & Blog): ') || 'Portfolio & Blog'
    const authorName = await question('Your Name: ')
    const authorEmail = await question('Your Email: ')
    const siteUrl = await question('Site URL (http://localhost:3000): ') || 'http://localhost:3000'
    const adminEmail = await question('Admin Email: ') || authorEmail
    const adminPassword = await question('Admin Password (admin123): ') || 'admin123'
    
    // Social media (optional)
    console.log('\n🌐 Social Media (optional):')
    const twitterUsername = await question('Twitter Username (@username): ')
    const linkedinUrl = await question('LinkedIn URL: ')
    const githubUrl = await question('GitHub URL: ')

    // Database
    console.log('\n🗄️ Database Configuration:')
    const mongoUri = await question('MongoDB URI (mongodb://localhost:27017/portfolio-blog): ') || 'mongodb://localhost:27017/portfolio-blog'

    // Generate NextAuth secret
    console.log('\n🔐 Generating secure keys...')
    const nextAuthSecret = require('crypto').randomBytes(32).toString('base64')

    // Update .env.local
    let envContent = fs.readFileSync(envPath, 'utf8')
    
    const replacements = {
      'SITE_NAME=Portfolio & Blog': `SITE_NAME=${siteName}`,
      'AUTHOR_NAME=Your Name': `AUTHOR_NAME=${authorName}`,
      'AUTHOR_EMAIL=your.email@example.com': `AUTHOR_EMAIL=${authorEmail}`,
      'SITE_URL=https://yoursite.com': `SITE_URL=${siteUrl}`,
      'ADMIN_EMAIL=admin@example.com': `ADMIN_EMAIL=${adminEmail}`,
      'ADMIN_PASSWORD=admin123': `ADMIN_PASSWORD=${adminPassword}`,
      'MONGODB_URI=mongodb://localhost:27017/portfolio-blog': `MONGODB_URI=${mongoUri}`,
      'NEXTAUTH_SECRET=your-secret-key-here-generate-with-openssl-rand-base64-32': `NEXTAUTH_SECRET=${nextAuthSecret}`,
      'NEXTAUTH_URL=http://localhost:3000': `NEXTAUTH_URL=${siteUrl}`,
    }

    if (twitterUsername) {
      replacements['TWITTER_USERNAME=@yourusername'] = `TWITTER_USERNAME=${twitterUsername}`
    }
    if (linkedinUrl) {
      replacements['LINKEDIN_URL=https://linkedin.com/in/yourusername'] = `LINKEDIN_URL=${linkedinUrl}`
    }
    if (githubUrl) {
      replacements['GITHUB_URL=https://github.com/yourusername'] = `GITHUB_URL=${githubUrl}`
    }

    Object.entries(replacements).forEach(([search, replace]) => {
      envContent = envContent.replace(search, replace)
    })

    fs.writeFileSync(envPath, envContent)
    console.log('✅ Updated .env.local with your configuration')

    // Update SEO configuration
    console.log('\n🔍 Updating SEO configuration...')
    const seoConfigPath = path.join(process.cwd(), 'src', 'lib', 'seo.ts')
    
    if (fs.existsSync(seoConfigPath)) {
      let seoContent = fs.readFileSync(seoConfigPath, 'utf8')
      
      seoContent = seoContent.replace(
        "siteName: 'Portfolio & Blog',",
        `siteName: '${siteName}',`
      )
      seoContent = seoContent.replace(
        "siteUrl: process.env.NEXTAUTH_URL || 'https://yoursite.com',",
        `siteUrl: process.env.NEXTAUTH_URL || '${siteUrl}',`
      )
      seoContent = seoContent.replace(
        "defaultTitle: 'Portfolio & Blog - Full Stack Developer',",
        `defaultTitle: '${siteName} - ${authorName}',`
      )
      seoContent = seoContent.replace(
        "name: 'Your Name',",
        `name: '${authorName}',`
      )
      seoContent = seoContent.replace(
        "email: 'your.email@example.com',",
        `email: '${authorEmail}',`
      )

      if (twitterUsername) {
        seoContent = seoContent.replace(
          "twitter: '@yourusername',",
          `twitter: '${twitterUsername}',`
        )
      }
      if (linkedinUrl) {
        seoContent = seoContent.replace(
          "linkedin: 'https://linkedin.com/in/yourusername',",
          `linkedin: '${linkedinUrl}',`
        )
      }
      if (githubUrl) {
        seoContent = seoContent.replace(
          "github: 'https://github.com/yourusername'",
          `github: '${githubUrl}'`
        )
      }

      fs.writeFileSync(seoConfigPath, seoContent)
      console.log('✅ Updated SEO configuration')
    }

    // Install dependencies if needed
    const nodeModulesPath = path.join(process.cwd(), 'node_modules')
    if (!fs.existsSync(nodeModulesPath)) {
      console.log('\n📦 Installing dependencies...')
      execSync('npm install', { stdio: 'inherit' })
      console.log('✅ Dependencies installed')
    }

    // Final instructions
    console.log('\n🎉 Setup Complete!')
    console.log('==================')
    console.log('\n📋 Next Steps:')
    console.log('1. Start MongoDB (if using local instance)')
    console.log('2. Run: npm run dev')
    console.log('3. Visit: http://localhost:3000')
    console.log('4. Go to: http://localhost:3000/setup (for initial admin setup)')
    console.log('5. Access admin panel: http://localhost:3000/admin')
    console.log('\n📚 Documentation:')
    console.log('- Setup Guide: ./SETUP_GUIDE.md')
    console.log('- API Testing: npm run test:api')
    console.log('- SEO Testing: npm run test:seo')
    console.log('\n🔧 Configuration Files:')
    console.log('- Environment: .env.local')
    console.log('- SEO Config: src/lib/seo.ts')
    console.log('\nHappy coding! 🚀')

  } catch (error) {
    console.error('\n❌ Setup failed:', error.message)
    process.exit(1)
  } finally {
    rl.close()
  }
}

// Run setup if this file is executed directly
if (require.main === module) {
  setup()
}

module.exports = { setup }