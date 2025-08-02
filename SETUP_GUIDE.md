# 🚀 Portfolio & Blog Platform - Complete Setup Guide

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Installation](#installation)
3. [Environment Configuration](#environment-configuration)
4. [Database Setup](#database-setup)
5. [Development](#development)
6. [Admin Setup](#admin-setup)
7. [Content Management](#content-management)
8. [SEO Configuration](#seo-configuration)
9. [Deployment](#deployment)
10. [Testing](#testing)
11. [Troubleshooting](#troubleshooting)

## 🔧 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18.0.0 or higher)
- **npm** or **yarn** or **pnpm**
- **MongoDB** (local or cloud instance)
- **Git**

### Optional but Recommended:
- **Docker** (for containerized deployment)
- **Cloudinary Account** (for image hosting)
- **Gmail Account** (for email functionality)

## 📦 Installation

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd portfolio-blog
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
# or
pnpm install
```

## ⚙️ Environment Configuration

### 1. Create Environment File
```bash
cp .env.example .env.local
```

### 2. Configure Environment Variables

Edit `.env.local` with your actual values:

#### **Required Variables:**
```env
# Database
MONGODB_URI=mongodb://localhost:27017/portfolio-blog

# Authentication
NEXTAUTH_SECRET=your-secret-key-here-generate-with-openssl-rand-base64-32
NEXTAUTH_URL=http://localhost:3000

# Admin User
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
```

#### **Optional but Recommended:**
```env
# Cloudinary (for image uploads)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Email (for contact form)
EMAIL_SERVER_HOST=smtp.gmail.com
EMAIL_SERVER_PORT=587
EMAIL_SERVER_USER=your-email@gmail.com
EMAIL_SERVER_PASSWORD=your-app-password
EMAIL_FROM=your-email@gmail.com

# Site Configuration
SITE_NAME=Your Portfolio
SITE_URL=https://yoursite.com
AUTHOR_NAME=Your Name
AUTHOR_EMAIL=your.email@example.com
```

### 3. Generate Secure Keys

Generate a secure NextAuth secret:
```bash
openssl rand -base64 32
```

## 🗄️ Database Setup

### Option 1: Local MongoDB
1. Install MongoDB locally
2. Start MongoDB service:
   ```bash
   mongod
   ```
3. Use connection string: `mongodb://localhost:27017/portfolio-blog`

### Option 2: MongoDB Atlas (Cloud)
1. Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get connection string and update `MONGODB_URI`

### Option 3: Docker MongoDB
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

## 🚀 Development

### 1. Start Development Server
```bash
npm run dev
```

### 2. Access the Application
- **Frontend**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin
- **API Documentation**: http://localhost:3000/api-docs

### 3. Initial Setup
Visit http://localhost:3000/setup to create your admin account and configure the site.

## 👨‍💼 Admin Setup

### 1. Access Admin Panel
Navigate to `/admin/login` and use your admin credentials.

### 2. Admin Features
- **Dashboard**: Overview of content and analytics
- **Blog Management**: Create, edit, delete blog posts
- **Project Management**: Manage portfolio projects
- **Skills Management**: Update your skills
- **Experience Management**: Add work experience
- **Education Management**: Add education history
- **Certifications**: Manage certifications
- **Contact Messages**: View contact form submissions

### 3. Admin Permissions
The admin user has full access to all content management features.

## 📝 Content Management

### Blog Posts
1. Go to `/admin/blog`
2. Click "Create New Post"
3. Fill in:
   - Title
   - Slug (auto-generated from title)
   - Excerpt
   - Content (supports Markdown)
   - Tags
   - Featured image
   - Status (draft/published)
   - Publish date

### Projects
1. Go to `/admin/projects`
2. Click "Create New Project"
3. Fill in:
   - Title
   - Description
   - Technology stack
   - Demo URL
   - GitHub URL
   - Featured image
   - Status (active/inactive)

### Skills
1. Go to `/admin/skills`
2. Add skills by category:
   - Frontend
   - Backend
   - Database
   - Tools
   - Other

### Experience
1. Go to `/admin/experience`
2. Add work experience:
   - Company name
   - Position
   - Duration
   - Description
   - Technologies used

## 🔍 SEO Configuration

### 1. Update SEO Settings
Edit `src/lib/seo.ts`:
```typescript
export const SEO_CONFIG = {
  siteName: 'Your Portfolio',
  siteUrl: 'https://yoursite.com',
  defaultTitle: 'Your Name - Full Stack Developer',
  defaultDescription: 'Your description here',
  author: {
    name: 'Your Name',
    email: 'your.email@example.com',
    twitter: '@yourusername',
    linkedin: 'https://linkedin.com/in/yourusername',
    github: 'https://github.com/yourusername'
  }
}
```

### 2. Google Search Console
1. Verify your site with Google Search Console
2. Submit your sitemap: `https://yoursite.com/sitemap.xml`
3. Update `GOOGLE_SITE_VERIFICATION` in environment variables

### 3. Analytics (Optional)
Add Google Analytics ID to environment variables:
```env
GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX
```

## 🌐 Deployment

### Option 1: Vercel (Recommended)
1. Install Vercel CLI:
   ```bash
   npm i -g vercel
   ```
2. Deploy:
   ```bash
   vercel
   ```
3. Add environment variables in Vercel dashboard

### Option 2: Docker
1. Build and run:
   ```bash
   docker-compose up -d
   ```

### Option 3: Traditional Hosting
1. Build the application:
   ```bash
   npm run build
   ```
2. Start production server:
   ```bash
   npm start
   ```

## 🧪 Testing

### API Testing
```bash
npm run test:api
```

### SEO Testing
```bash
npm run test:seo
```

### Manual Testing Checklist
- [ ] Homepage loads correctly
- [ ] Admin login works
- [ ] Blog posts can be created/edited
- [ ] Projects can be managed
- [ ] Contact form works
- [ ] Search functionality works
- [ ] SEO meta tags are present
- [ ] Sitemap.xml is accessible
- [ ] Robots.txt is accessible

## 🔧 Troubleshooting

### Common Issues

#### 1. Database Connection Error
```
Error: MongoNetworkError: failed to connect to server
```
**Solution**: Check MongoDB is running and connection string is correct.

#### 2. NextAuth Configuration Error
```
Error: Please define a NEXTAUTH_SECRET environment variable
```
**Solution**: Generate and set NEXTAUTH_SECRET in environment variables.

#### 3. Image Upload Issues
```
Error: Cloudinary configuration missing
```
**Solution**: Configure Cloudinary credentials or use local file storage.

#### 4. Email Not Sending
```
Error: Invalid login credentials
```
**Solution**: 
- Use App Password for Gmail
- Enable 2FA and generate App Password
- Update EMAIL_SERVER_PASSWORD

#### 5. Build Errors
```
Error: Module not found
```
**Solution**: 
- Clear node_modules and reinstall
- Check import paths
- Ensure all dependencies are installed

### Debug Mode
Set environment variable for detailed logging:
```env
NODE_ENV=development
DEBUG=true
```

### Performance Issues
1. Check database indexes
2. Optimize images
3. Enable caching
4. Use CDN for static assets

## 📚 Additional Resources

### Documentation
- [Next.js Documentation](https://nextjs.org/docs)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [NextAuth.js Documentation](https://next-auth.js.org/)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)

### Tools
- [MongoDB Compass](https://www.mongodb.com/products/compass) - Database GUI
- [Postman](https://www.postman.com/) - API testing
- [Lighthouse](https://developers.google.com/web/tools/lighthouse) - Performance testing

### SEO Tools
- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [Google Rich Results Test](https://search.google.com/test/rich-results)
- [Google Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)

## 🆘 Support

If you encounter any issues:

1. Check this troubleshooting guide
2. Search existing issues in the repository
3. Create a new issue with:
   - Error message
   - Steps to reproduce
   - Environment details
   - Screenshots (if applicable)

## 🎉 Congratulations!

You now have a fully functional portfolio and blog platform with:
- ✅ Modern Next.js 14 with TypeScript
- ✅ MongoDB database with Mongoose
- ✅ Authentication system
- ✅ Admin dashboard
- ✅ Blog system with SEO
- ✅ Project portfolio
- ✅ Contact form
- ✅ Search functionality
- ✅ Responsive design
- ✅ Dark mode support
- ✅ Docker deployment ready

Happy coding! 🚀