import swaggerJSDoc from 'swagger-jsdoc'

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Portfolio & Blog API',
      version: '1.0.0',
      description: 'A comprehensive API for managing portfolio and blog content',
      contact: {
        name: 'API Support',
        email: 'support@example.com',
      },
    },
    servers: [
      {
        url: process.env.NEXTAUTH_URL || 'http://localhost:3000',
        description: 'Development server',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        Project: {
          type: 'object',
          required: ['title', 'description', 'excerpt', 'imageUrl', 'techStack'],
          properties: {
            _id: {
              type: 'string',
              description: 'Project ID',
            },
            title: {
              type: 'string',
              maxLength: 100,
              description: 'Project title',
            },
            description: {
              type: 'string',
              maxLength: 2000,
              description: 'Project description',
            },
            excerpt: {
              type: 'string',
              maxLength: 300,
              description: 'Project excerpt',
            },
            imageUrl: {
              type: 'string',
              format: 'uri',
              description: 'Project image URL',
            },
            githubUrl: {
              type: 'string',
              format: 'uri',
              description: 'GitHub repository URL',
            },
            demoUrl: {
              type: 'string',
              format: 'uri',
              description: 'Live demo URL',
            },
            techStack: {
              type: 'array',
              items: {
                type: 'string',
              },
              description: 'Technologies used',
            },
            featured: {
              type: 'boolean',
              description: 'Whether project is featured',
            },
            status: {
              type: 'string',
              enum: ['active', 'inactive'],
              description: 'Project status',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
        BlogPost: {
          type: 'object',
          required: ['title', 'content', 'excerpt'],
          properties: {
            _id: {
              type: 'string',
              description: 'Blog post ID',
            },
            title: {
              type: 'string',
              maxLength: 200,
              description: 'Blog post title',
            },
            slug: {
              type: 'string',
              description: 'URL slug',
            },
            content: {
              type: 'string',
              description: 'Blog post content (Markdown)',
            },
            excerpt: {
              type: 'string',
              maxLength: 500,
              description: 'Blog post excerpt',
            },
            tags: {
              type: 'array',
              items: {
                type: 'string',
              },
              description: 'Blog post tags',
            },
            imageUrl: {
              type: 'string',
              format: 'uri',
              description: 'Featured image URL',
            },
            status: {
              type: 'string',
              enum: ['draft', 'published'],
              description: 'Publication status',
            },
            publishedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Publication date',
            },
            readTime: {
              type: 'number',
              description: 'Estimated reading time in minutes',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
        Skill: {
          type: 'object',
          required: ['name', 'level', 'category', 'yearsOfExperience'],
          properties: {
            _id: {
              type: 'string',
              description: 'Skill ID',
            },
            name: {
              type: 'string',
              maxLength: 50,
              description: 'Skill name',
            },
            level: {
              type: 'string',
              enum: ['beginner', 'intermediate', 'advanced', 'expert'],
              description: 'Skill level',
            },
            category: {
              type: 'string',
              maxLength: 50,
              description: 'Skill category',
            },
            description: {
              type: 'string',
              maxLength: 500,
              description: 'Skill description',
            },
            yearsOfExperience: {
              type: 'number',
              minimum: 0,
              maximum: 50,
              description: 'Years of experience',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
        Contact: {
          type: 'object',
          required: ['name', 'email', 'subject', 'message'],
          properties: {
            _id: {
              type: 'string',
              description: 'Contact ID',
            },
            name: {
              type: 'string',
              maxLength: 100,
              description: 'Contact name',
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Contact email',
            },
            subject: {
              type: 'string',
              maxLength: 200,
              description: 'Message subject',
            },
            message: {
              type: 'string',
              maxLength: 2000,
              description: 'Message content',
            },
            status: {
              type: 'string',
              enum: ['new', 'read', 'replied'],
              description: 'Message status',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
        ApiResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              description: 'Request success status',
            },
            data: {
              type: 'object',
              description: 'Response data',
            },
            message: {
              type: 'string',
              description: 'Response message',
            },
            error: {
              type: 'string',
              description: 'Error message',
            },
          },
        },
        PaginatedResponse: {
          type: 'object',
          properties: {
            data: {
              type: 'array',
              items: {
                type: 'object',
              },
              description: 'Array of items',
            },
            pagination: {
              type: 'object',
              properties: {
                page: {
                  type: 'number',
                  description: 'Current page',
                },
                limit: {
                  type: 'number',
                  description: 'Items per page',
                },
                total: {
                  type: 'number',
                  description: 'Total items',
                },
                pages: {
                  type: 'number',
                  description: 'Total pages',
                },
                hasNext: {
                  type: 'boolean',
                  description: 'Has next page',
                },
                hasPrev: {
                  type: 'boolean',
                  description: 'Has previous page',
                },
              },
            },
          },
        },
      },
    },
    tags: [
      {
        name: 'Projects',
        description: 'Portfolio projects management',
      },
      {
        name: 'Blog',
        description: 'Blog posts management',
      },
      {
        name: 'Skills',
        description: 'Skills management',
      },
      {
        name: 'Experience',
        description: 'Work experience management',
      },
      {
        name: 'Education',
        description: 'Education records management',
      },
      {
        name: 'Certifications',
        description: 'Certifications management',
      },
      {
        name: 'Contact',
        description: 'Contact messages management',
      },
      {
        name: 'Dashboard',
        description: 'Dashboard statistics',
      },
    ],
  },
  apis: ['./src/app/api/**/*.ts'], // Path to the API files
}

export const swaggerSpec = swaggerJSDoc(options)