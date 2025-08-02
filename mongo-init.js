// MongoDB initialization script
db = db.getSiblingDB('portfolio-blog');

// Create collections with indexes
db.createCollection('users');
db.createCollection('projects');
db.createCollection('blogposts');
db.createCollection('experiences');
db.createCollection('educations');
db.createCollection('skills');
db.createCollection('certifications');
db.createCollection('contacts');

// Create indexes for better performance
db.users.createIndex({ "email": 1 }, { unique: true });
db.projects.createIndex({ "title": "text", "description": "text" });
db.projects.createIndex({ "featured": -1, "createdAt": -1 });
db.blogposts.createIndex({ "slug": 1 }, { unique: true });
db.blogposts.createIndex({ "title": "text", "content": "text", "excerpt": "text" });
db.blogposts.createIndex({ "status": 1, "publishedAt": -1 });
db.experiences.createIndex({ "startDate": -1 });
db.educations.createIndex({ "startDate": -1 });
db.skills.createIndex({ "category": 1, "level": -1 });
db.certifications.createIndex({ "issueDate": -1 });
db.contacts.createIndex({ "status": 1, "createdAt": -1 });

print('Database initialized successfully!');