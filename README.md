# Portfolio & Blog Platform

A modern, full-stack portfolio and blog platform built with Next.js 14, TypeScript, TailwindCSS, and MongoDB.

## 🚀 Features

### Public Features
- **Responsive Portfolio**: Showcase projects, skills, experience, and education
- **Blog System**: Markdown-based blog with tags and search
- **Contact Form**: Contact form with email notifications
- **SEO Optimized**: Meta tags, sitemap, robots.txt
- **Dark Mode**: System-based dark/light theme switching
- **Performance**: Optimized images, lazy loading, and caching

### Admin Features
- **Authentication**: Secure admin login with NextAuth.js
- **Content Management**: Full CRUD operations for all content
- **Image Upload**: Cloudinary integration for image management
- **Rich Text Editor**: Markdown editor for blog posts
- **Analytics Dashboard**: Content statistics and insights

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, TailwindCSS
- **Backend**: Next.js API Routes, MongoDB, Mongoose
- **Authentication**: NextAuth.js
- **Image Upload**: Cloudinary
- **Deployment**: Docker, Docker Compose

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- MongoDB (local or cloud)
- Cloudinary account (for image uploads)

### 1. Clone and Install Dependencies

```bash
git clone <repository-url>
cd portfolio-blog
npm install
```

### 2. Environment Setup

Copy `.env.example` to `.env.local` and fill in your values:

```bash
cp .env.example .env.local
```

Required environment variables:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/portfolio-blog

# Authentication
NEXTAUTH_SECRET=your-secret-key-here
NEXTAUTH_URL=http://localhost:3000

# Cloudinary
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
```

### 3. Database Setup

Make sure MongoDB is running, then start the development server:

```bash
npm run dev
```

### 4. Initial Setup

1. Visit `http://localhost:3000/setup`
2. Create your admin account
3. Login at `http://localhost:3000/admin/login`

## 🐳 Docker Deployment

### Development with Docker

```bash
# Build and run with docker-compose
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Production Deployment

```bash
# Build production image
docker build -t portfolio-blog .

# Run with production environment
docker run -d \
  --name portfolio-blog \
  -p 3000:3000 \
  --env-file .env.production \
  portfolio-blog
```

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── admin/             # Admin dashboard pages
│   ├── api/               # API routes
│   ├── blog/              # Blog pages
│   ├── projects/          # Project pages
│   └── ...
├── components/            # React components
├── lib/                   # Utility libraries
├── models/                # Mongoose models
├── types/                 # TypeScript types
└── utils/                 # Helper functions
```

## 🔧 API Endpoints

### Public Endpoints
- `GET /api/projects` - Get projects (with pagination)
- `GET /api/projects/[id]` - Get single project
- `GET /api/blog` - Get blog posts
- `GET /api/blog/[slug]` - Get single blog post
- `POST /api/contact` - Submit contact form

### Admin Endpoints (Protected)
- `POST /api/projects` - Create project
- `PUT /api/projects/[id]` - Update project
- `DELETE /api/projects/[id]` - Delete project
- `POST /api/blog` - Create blog post
- `PUT /api/blog/[id]` - Update blog post
- `DELETE /api/blog/[id]` - Delete blog post

## 🎨 Customization

### Styling
- Edit `tailwind.config.js` for theme customization
- Modify `src/app/globals.css` for global styles
- Update color scheme in TailwindCSS configuration

### Content
- Update personal information in components
- Modify social links in navbar and footer
- Customize hero section content

### Features
- Add new content types by creating models and API routes
- Extend admin dashboard with new pages
- Integrate additional services (analytics, email, etc.)

## 📝 Content Management

### Projects
1. Login to admin dashboard
2. Navigate to Projects section
3. Add/edit projects with images, descriptions, and tech stack
4. Mark projects as featured to display on homepage

### Blog Posts
1. Create new blog posts in Markdown format
2. Add tags for categorization
3. Set publish status and dates
4. SEO metadata is automatically generated

### Other Content
- **Skills**: Manage technical skills by category
- **Experience**: Add work experience and education
- **Certifications**: Track professional certifications

## 🔒 Security

- Password hashing with bcrypt
- JWT-based authentication
- Protected admin routes with middleware
- Input validation and sanitization
- CORS configuration

## 📈 Performance

- Image optimization with Next.js Image component
- Lazy loading for components and images
- Database indexing for fast queries
- Caching strategies for static content

## 🚀 Deployment Options

### Vercel (Recommended)
1. Connect your GitHub repository
2. Add environment variables
3. Deploy automatically

### Docker
Use the provided Dockerfile and docker-compose.yml for containerized deployment.

### Traditional Hosting
Build the project and deploy the `.next` folder to any Node.js hosting provider.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the documentation
2. Search existing issues
3. Create a new issue with detailed information

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- TailwindCSS for the utility-first CSS framework
- MongoDB for the flexible database solution
- All open-source contributors

---

**Happy coding!** 🎉