# Factory Egypt API Documentation

This directory contains the API documentation files for the Factory Egypt CMS API.

## 📁 Files

### 1. `openapi.json`
OpenAPI 3.0 specification in JSON format. This is the standard format for API documentation and can be used with various tools.

**Use cases:**
- Import into Swagger UI
- Generate API clients automatically
- API testing and validation
- Documentation hosting

### 2. `openapi.yaml`
OpenAPI 3.0 specification in YAML format. Same content as JSON but more human-readable.

**Use cases:**
- Easier to read and edit manually
- Version control friendly
- Documentation review

### 3. `postman-collection.json`
Postman Collection v2.1 format. Ready to import into Postman for API testing.

**Use cases:**
- Manual API testing
- Automated testing with Newman
- Team collaboration
- API exploration

---

## 🚀 Quick Start

### Option 1: Using Postman (Recommended for Testing)

1. **Import the Collection**
   - Open Postman
   - Click "Import" button
   - Select `postman-collection.json`
   - Collection will be imported with all endpoints organized by tags

2. **Configure Variables**
   - Click on the collection name
   - Go to "Variables" tab
   - Set `baseUrl` to your API URL:
     - Development: `http://localhost:3001`
     - Production: `https://api.factoryegypt.com`

3. **Authenticate**
   - Find the "Auth" folder
   - Run the "User login" request with credentials:
     ```json
     {
       "email": "admin@admin.com",
       "password": "admin123"
     }
     ```
   - Copy the `accessToken` from the response
   - Set the `jwt_token` variable with this token

4. **Test Endpoints**
   - All authenticated endpoints will automatically use the JWT token
   - Explore different folders (Services, Projects, Content, etc.)
   - Modify request bodies as needed

### Option 2: Using Swagger UI

1. **Start the API Server**
   ```bash
   cd /Users/java/Documents/factory_egypt/apps/api
   pnpm dev
   ```

2. **Access Swagger UI**
   - Open browser: http://localhost:3001/api
   - Interactive documentation with "Try it out" feature

3. **Authenticate in Swagger**
   - Click "Authorize" button (top right)
   - Login via `/api/auth/login` endpoint
   - Copy the `accessToken` from response
   - Click "Authorize" again and enter: `Bearer <your-token>`
   - Click "Authorize" and "Close"

4. **Test Endpoints**
   - All endpoints are organized by tags
   - Click "Try it out" on any endpoint
   - Fill in parameters/body
   - Click "Execute"

### Option 3: Using cURL

```bash
# 1. Login
curl -X POST http://localhost:3001/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@admin.com","password":"admin123"}'

# 2. Save the token from response
TOKEN="<your-access-token>"

# 3. Use the token for authenticated requests
curl -X GET http://localhost:3001/api/admin/services \
  -H "Authorization: Bearer $TOKEN"
```

---

## 📚 API Overview

### Base URLs
- **Development**: `http://localhost:3001`
- **Production**: `https://api.factoryegypt.com`

### Authentication
Most admin endpoints require Bearer token authentication:
```
Authorization: Bearer <your-jwt-token>
```

### Endpoints by Category

#### 🔐 Auth
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/register` - Register new admin user
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password with token
- `GET /api/auth/profile` - Get current user profile
- `POST /api/auth/logout` - Logout

#### 🛠️ Services (Admin)
- `GET /api/admin/services` - List all services
- `GET /api/admin/services/:id` - Get service by ID
- `POST /api/admin/services` - Create new service
- `PUT /api/admin/services/:id` - Update service
- `DELETE /api/admin/services/:id` - Delete service

#### 📁 Projects (Admin)
- `GET /api/admin/projects` - List all projects
- `GET /api/admin/projects/:id` - Get project by ID
- `POST /api/admin/projects` - Create new project
- `PUT /api/admin/projects/:id` - Update project
- `DELETE /api/admin/projects/:id` - Delete project

#### 📝 Content (Admin)
- `POST /api/admin/content/:page/:section` - Update page content
- `GET /api/admin/milestones` - List milestones
- `POST /api/admin/milestones` - Create milestone
- `PUT /api/admin/milestones/:id` - Update milestone
- `DELETE /api/admin/milestones/:id` - Delete milestone
- `GET /api/admin/clients` - List clients
- `POST /api/admin/clients` - Create client
- `PUT /api/admin/clients/:id` - Update client
- `DELETE /api/admin/clients/:id` - Delete client

#### 📧 Contact (Admin)
- `GET /api/admin/inquiries` - List contact submissions
- `GET /api/admin/inquiries/:id` - Get submission details
- `PUT /api/admin/inquiries/:id` - Update submission status
- `GET /api/admin/inquiries/export` - Export submissions as CSV

#### 🖼️ Media (Admin)
- `GET /api/admin/media` - List media files
- `POST /api/admin/media` - Upload media file
- `PUT /api/admin/media/:id` - Update media metadata
- `DELETE /api/admin/media/:id` - Delete media file

#### 🔍 SEO (Admin)
- `GET /api/seo` - List all SEO settings
- `PUT /api/seo/:page` - Update SEO settings for page

#### 👥 Users (Admin)
- `GET /api/users` - List all users
- `POST /api/users` - Create new user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

#### 🌐 Public Endpoints (No Auth Required)
- `GET /api/services` - List published services
- `GET /api/services/:slug` - Get service by slug
- `GET /api/projects` - List published projects
- `GET /api/projects/:slug` - Get project by slug
- `GET /api/content/:page` - Get page content
- `GET /api/clients` - Get visible client logos
- `GET /api/milestones` - Get visible milestones
- `POST /api/contact` - Submit contact form

---

## 🔄 Regenerating Documentation

If you make changes to the API, regenerate the documentation:

```bash
cd /Users/java/Documents/factory_egypt/apps/api
pnpm swagger
```

This will update all three files:
- `openapi.json`
- `openapi.yaml`
- `postman-collection.json`

---

## 📖 Postman Collection Details

### Collection Structure

The Postman collection is organized by API tags:

```
Factory Egypt API
├── Auth
│   ├── User login
│   ├── Refresh access token
│   ├── Register new admin user
│   ├── Request password reset
│   ├── Reset password with token
│   ├── Get current user profile
│   └── Logout
├── Services
│   ├── List all services (admin)
│   ├── Get service by ID
│   ├── Create new service
│   ├── Update service
│   ├── Delete service
│   ├── List all published services
│   └── Get service by slug
├── Projects
│   ├── List all projects (admin)
│   ├── Get project by ID
│   ├── Create new project
│   ├── Update project
│   ├── Archive project
│   ├── List published projects
│   └── Get project by slug
├── Content
│   ├── Update page content section
│   ├── List all milestones (admin)
│   ├── Create milestone
│   ├── Update milestone
│   ├── Delete milestone
│   ├── List all clients (admin)
│   ├── Create client
│   ├── Update client
│   ├── Delete client
│   ├── Get page content
│   ├── Get visible milestones
│   └── Get visible client logos
├── Contact
│   ├── Submit contact form
│   ├── List contact submissions
│   ├── Get contact submission details
│   ├── Update contact submission status
│   └── Export contact submissions
├── Media
│   ├── List media files
│   ├── Upload media file
│   ├── Get media by ID
│   ├── Update media metadata
│   └── Delete media file
├── SEO
│   ├── List all SEO settings
│   └── Update SEO settings for page
└── Users
    ├── List all users
    ├── Create new user
    ├── Update user
    └── Delete user
```

### Collection Variables

| Variable | Description | Default Value |
|----------|-------------|---------------|
| `baseUrl` | API base URL | `http://localhost:3001` |
| `jwt_token` | JWT access token | (empty - set after login) |

### Authentication Flow

1. **Login Request**
   ```
   POST {{baseUrl}}/api/auth/login
   Body: {
     "email": "admin@admin.com",
     "password": "admin123"
   }
   ```

2. **Copy Token**
   From response:
   ```json
   {
     "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
     "user": { ... }
   }
   ```

3. **Set Variable**
   - Click collection name → Variables tab
   - Set `jwt_token` to the `accessToken` value
   - Save

4. **Use Authenticated Endpoints**
   All admin endpoints will automatically include:
   ```
   Authorization: Bearer {{jwt_token}}
   ```

---

## 🧪 Testing Workflow

### 1. Setup
```bash
# Start API server
cd /Users/java/Documents/factory_egypt/apps/api
pnpm dev
```

### 2. Import Collection
- Import `postman-collection.json` into Postman
- Set `baseUrl` to `http://localhost:3001`

### 3. Authenticate
- Run "User login" request
- Copy `accessToken` from response
- Set `jwt_token` variable

### 4. Test CRUD Operations

**Create a Service:**
```
POST {{baseUrl}}/api/admin/services
Body: {
  "title": "Test Service",
  "slug": "test-service",
  "description": "Test description",
  "icon": "icon-name",
  "status": "PUBLISHED"
}
```

**Get All Services:**
```
GET {{baseUrl}}/api/admin/services
```

**Update Service:**
```
PUT {{baseUrl}}/api/admin/services/:id
Body: {
  "title": "Updated Service"
}
```

**Delete Service:**
```
DELETE {{baseUrl}}/api/admin/services/:id
```

### 5. Test Public Endpoints
Public endpoints don't require authentication:
```
GET {{baseUrl}}/api/services
GET {{baseUrl}}/api/projects
GET {{baseUrl}}/api/clients
```

---

## 🛠️ Advanced Usage

### Using Newman (CLI)

Newman is Postman's command-line collection runner:

```bash
# Install Newman
npm install -g newman

# Run collection
newman run postman-collection.json \
  --env-var "baseUrl=http://localhost:3001" \
  --env-var "jwt_token=your-token-here"

# Run with environment file
newman run postman-collection.json -e environment.json

# Generate HTML report
newman run postman-collection.json \
  --reporters cli,html \
  --reporter-html-export report.html
```

### Automated Testing

Create a test script:

```javascript
// test-api.js
const newman = require('newman');

newman.run({
  collection: require('./postman-collection.json'),
  environment: {
    values: [
      { key: 'baseUrl', value: 'http://localhost:3001' },
      { key: 'jwt_token', value: process.env.JWT_TOKEN }
    ]
  },
  reporters: ['cli', 'json'],
  reporter: {
    json: {
      export: './test-results.json'
    }
  }
}, (err) => {
  if (err) throw err;
  console.log('Collection run complete!');
});
```

---

## 📊 Response Examples

### Successful Response
```json
{
  "id": "clx123abc",
  "title": "Web Development",
  "slug": "web-development",
  "description": "Custom web development services",
  "status": "PUBLISHED",
  "createdAt": "2026-01-10T10:00:00.000Z",
  "updatedAt": "2026-01-10T10:00:00.000Z"
}
```

### Error Response
```json
{
  "statusCode": 401,
  "message": "Unauthorized",
  "error": "Unauthorized"
}
```

### Validation Error
```json
{
  "statusCode": 400,
  "message": [
    "title should not be empty",
    "slug must be a string"
  ],
  "error": "Bad Request"
}
```

---

## 🔒 Security Notes

1. **Never commit JWT tokens** to version control
2. **Use environment variables** for sensitive data
3. **Rotate tokens regularly** in production
4. **Use HTTPS** in production environments
5. **Implement rate limiting** for public endpoints
6. **Validate all inputs** on both client and server

---

## 🐛 Troubleshooting

### Issue: 401 Unauthorized
**Solution**: 
- Ensure you've logged in and obtained a token
- Check that `jwt_token` variable is set correctly
- Token may have expired - login again

### Issue: 404 Not Found
**Solution**:
- Verify the API server is running
- Check the `baseUrl` variable is correct
- Ensure endpoint path is correct

### Issue: CORS Error
**Solution**:
- API server must be running
- Check CORS configuration in `main.ts`
- Ensure origin is allowed

### Issue: Validation Error
**Solution**:
- Check request body matches the schema
- Ensure all required fields are present
- Verify data types are correct

---

## 📞 Support

For issues or questions:
- **Email**: info@factoryegypt.com
- **Documentation**: http://localhost:3001/api (when server is running)
- **Repository**: Check project README

---

## 📝 Version History

- **v1.0.0** (2026-01-10)
  - Initial API documentation
  - All CRUD endpoints implemented
  - Authentication with JWT
  - Postman collection with auto-authentication

---

**Last Updated**: January 10, 2026  
**Generated By**: Swagger/OpenAPI Generator Script  
**Format**: OpenAPI 3.0 / Postman Collection v2.1
