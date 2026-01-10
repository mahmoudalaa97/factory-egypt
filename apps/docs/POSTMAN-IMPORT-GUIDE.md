# 📮 Postman Import Guide - Factory Egypt API

This guide will help you import and use the Factory Egypt API collection in Postman.

---

## 🚀 Quick Start (5 Minutes)

### Step 1: Import the Collection

1. **Open Postman** (Download from https://www.postman.com if you don't have it)

2. **Import the Collection**
   - Click the **"Import"** button (top left)
   - Click **"Choose Files"** or drag and drop
   - Select: `postman-collection.json`
   - Click **"Import"**

   ![Import Button](https://i.imgur.com/example.png)

3. **Verify Import**
   - You should see "Factory Egypt API" in your collections
   - It should have 8 folders (Auth, Services, Projects, etc.)

### Step 2: Configure Variables

1. **Open Collection Settings**
   - Click on "Factory Egypt API" collection name
   - Go to **"Variables"** tab

2. **Set Base URL**
   - Find the `baseUrl` variable
   - Set **CURRENT VALUE** to: `http://localhost:3001`
   - Click **"Save"** (Ctrl+S / Cmd+S)

   | Variable | Initial Value | Current Value |
   |----------|---------------|---------------|
   | baseUrl | http://localhost:3001 | `http://localhost:3001` |
   | jwt_token | (empty) | (leave empty for now) |

### Step 3: Start the API Server

```bash
# Open terminal and run:
cd /Users/java/Documents/factory_egypt/apps/api
pnpm dev

# Wait for:
# 🚀 API server is running on: http://localhost:3001
# 📚 API documentation available at: http://localhost:3001/api
```

### Step 4: Login and Get Token

1. **Find Login Request**
   - Expand "Auth" folder
   - Click on **"User login"** request

2. **Send Login Request**
   - The body should already have:
     ```json
     {
       "email": "admin@admin.com",
       "password": "admin123"
     }
     ```
   - Click **"Send"** button

3. **Copy the Token**
   - In the response, find `accessToken`
   - Copy the entire token (it's a long string starting with `eyJ...`)
   
   Example response:
   ```json
   {
     "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJjbHg...",
     "user": {
       "id": "clx123",
       "email": "admin@admin.com",
       "name": "Admin User",
       "role": "SUPER_ADMIN"
     }
   }
   ```

4. **Set Token Variable**
   - Go back to collection **"Variables"** tab
   - Find `jwt_token` variable
   - Paste the token in **CURRENT VALUE**
   - Click **"Save"**

### Step 5: Test an Authenticated Endpoint

1. **Open Services Folder**
   - Expand "Services" folder
   - Click **"List all services (admin)"**

2. **Send Request**
   - Click **"Send"**
   - You should get a list of services (may be empty)
   - Status should be **200 OK**

3. **Success! 🎉**
   - You're now ready to use all API endpoints
   - The token will be automatically included in all authenticated requests

---

## 📚 Collection Structure

```
Factory Egypt API
│
├── 🔐 Auth (7 requests)
│   ├── User login ⭐ (Start here!)
│   ├── Refresh access token
│   ├── Register new admin user
│   ├── Request password reset
│   ├── Reset password with token
│   ├── Get current user profile
│   └── Logout
│
├── 🛠️ Services (7 requests)
│   ├── List all services (admin) 🔒
│   ├── Get service by ID 🔒
│   ├── Create new service 🔒
│   ├── Update service 🔒
│   ├── Delete service 🔒
│   ├── List all published services (public)
│   └── Get service by slug (public)
│
├── 📁 Projects (7 requests)
│   ├── List all projects (admin) 🔒
│   ├── Get project by ID 🔒
│   ├── Create new project 🔒
│   ├── Update project 🔒
│   ├── Archive project 🔒
│   ├── List published projects (public)
│   └── Get project by slug (public)
│
├── 📝 Content (12 requests)
│   ├── Milestones (4 requests) 🔒
│   ├── Clients (4 requests) 🔒
│   ├── Page Content (4 requests)
│   └── Public endpoints
│
├── 📧 Contact (5 requests)
│   ├── Submit contact form (public)
│   └── Manage submissions 🔒
│
├── 🖼️ Media (5 requests) 🔒
│   ├── List, Upload, Update, Delete
│
├── 🔍 SEO (2 requests) 🔒
│   └── Manage SEO settings
│
└── 👥 Users (4 requests) 🔒
    └── User management

Legend:
🔒 = Requires authentication (JWT token)
⭐ = Start here first
```

---

## 🔑 Authentication Flow

### Visual Flow

```
┌─────────────────┐
│  1. Login       │
│  POST /auth/    │
│     login       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  2. Get Token   │
│  Copy access    │
│     Token       │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  3. Set Token   │
│  Collection →   │
│  Variables →    │
│  jwt_token      │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  4. Use API     │
│  All requests   │
│  auto-include   │
│  token          │
└─────────────────┘
```

### How It Works

1. **Login Request** sends credentials
2. **Server** validates and returns JWT token
3. **You** copy token to collection variable
4. **All authenticated requests** automatically include:
   ```
   Authorization: Bearer {{jwt_token}}
   ```

---

## 🧪 Testing Workflow

### Create → Read → Update → Delete (CRUD)

#### Example: Managing Services

**1. Create a Service**
```
Request: POST /api/admin/services
Body:
{
  "title": "Mobile App Development",
  "slug": "mobile-app-development",
  "description": "Custom mobile app development for iOS and Android",
  "icon": "smartphone",
  "status": "PUBLISHED"
}

Response: 201 Created
{
  "id": "clx456def",
  "title": "Mobile App Development",
  ...
}
```

**2. Read (List) Services**
```
Request: GET /api/admin/services

Response: 200 OK
[
  {
    "id": "clx456def",
    "title": "Mobile App Development",
    ...
  }
]
```

**3. Update the Service**
```
Request: PUT /api/admin/services/clx456def
Body:
{
  "description": "Updated description"
}

Response: 200 OK
{
  "id": "clx456def",
  "description": "Updated description",
  ...
}
```

**4. Delete the Service**
```
Request: DELETE /api/admin/services/clx456def

Response: 200 OK
{
  "message": "Service deleted successfully"
}
```

---

## 🎯 Common Use Cases

### Use Case 1: Test User Registration

1. Go to **Auth → Register new admin user**
2. Modify the body:
   ```json
   {
     "email": "newadmin@example.com",
     "password": "SecurePass123!",
     "name": "New Admin"
   }
   ```
3. Click **Send**
4. User should be created

### Use Case 2: Upload Media

1. Go to **Media → Upload media file**
2. In Body tab:
   - Select **form-data**
   - Add key `file` (type: File)
   - Choose an image file
   - Add key `folder` (type: Text) = `"services"`
   - Add key `altText` (type: Text) = `"Service icon"`
3. Click **Send**
4. Media URL returned in response

### Use Case 3: Submit Contact Form (Public)

1. Go to **Contact → Submit contact form**
2. This doesn't require authentication
3. Modify body:
   ```json
   {
     "name": "John Doe",
     "email": "john@example.com",
     "phone": "+1234567890",
     "company": "Tech Corp",
     "message": "Interested in your services"
   }
   ```
4. Click **Send**
5. Submission created

### Use Case 4: Manage SEO Settings

1. Go to **SEO → Update SEO settings for page**
2. Set path parameter: `page` = `home`
3. Modify body:
   ```json
   {
     "metaTitle": "Factory Egypt - Leading Construction Company",
     "metaDescription": "Expert construction services in Egypt",
     "keywords": ["construction", "egypt", "building"]
   }
   ```
4. Click **Send**
5. SEO settings updated

---

## 🔧 Advanced Features

### Using Environments

Create different environments for different servers:

1. **Create Environment**
   - Click "Environments" (left sidebar)
   - Click "+" to create new
   - Name it "Development"

2. **Add Variables**
   ```
   baseUrl: http://localhost:3001
   jwt_token: (empty)
   ```

3. **Create Production Environment**
   - Name: "Production"
   - Variables:
     ```
     baseUrl: https://api.factoryegypt.com
     jwt_token: (empty)
     ```

4. **Switch Environments**
   - Use dropdown (top right) to switch
   - Collection will use the active environment's variables

### Pre-request Scripts

Automatically login before requests:

```javascript
// Pre-request script for collection
if (!pm.collectionVariables.get("jwt_token")) {
  pm.sendRequest({
    url: pm.collectionVariables.get("baseUrl") + "/api/auth/login",
    method: 'POST',
    header: {
      'Content-Type': 'application/json'
    },
    body: {
      mode: 'raw',
      raw: JSON.stringify({
        email: "admin@admin.com",
        password: "admin123"
      })
    }
  }, (err, res) => {
    if (!err) {
      const token = res.json().accessToken;
      pm.collectionVariables.set("jwt_token", token);
    }
  });
}
```

### Tests

Add automatic tests to requests:

```javascript
// Tests tab for any request
pm.test("Status code is 200", function () {
  pm.response.to.have.status(200);
});

pm.test("Response has data", function () {
  const jsonData = pm.response.json();
  pm.expect(jsonData).to.be.an('object');
});

pm.test("Response time is less than 500ms", function () {
  pm.expect(pm.response.responseTime).to.be.below(500);
});
```

---

## 🐛 Troubleshooting

### Problem: "Could not send request"

**Symptoms:**
- Red error message
- "Error: connect ECONNREFUSED"

**Solution:**
1. Check API server is running: `pnpm dev`
2. Verify `baseUrl` is correct: `http://localhost:3001`
3. Check port 3001 is not blocked by firewall

### Problem: "401 Unauthorized"

**Symptoms:**
- Response: `{"statusCode": 401, "message": "Unauthorized"}`

**Solution:**
1. Login again via "User login" request
2. Copy new `accessToken` from response
3. Update `jwt_token` variable
4. Save collection (Ctrl+S / Cmd+S)
5. Try request again

### Problem: "404 Not Found"

**Symptoms:**
- Response: `{"statusCode": 404, "message": "Cannot GET /api/..."}`

**Solution:**
1. Check endpoint URL is correct
2. Verify API server is running
3. Check for typos in path
4. Ensure using correct HTTP method (GET, POST, PUT, DELETE)

### Problem: "400 Bad Request - Validation Error"

**Symptoms:**
- Response: `{"statusCode": 400, "message": ["field should not be empty"]}`

**Solution:**
1. Check request body has all required fields
2. Verify data types are correct (string, number, boolean)
3. Check field names match exactly (case-sensitive)
4. Review API documentation for required fields

### Problem: Token Expired

**Symptoms:**
- Was working, now getting 401 errors
- Token is set but still unauthorized

**Solution:**
1. JWT tokens expire after some time
2. Login again to get fresh token
3. Or use "Refresh access token" endpoint
4. Update `jwt_token` variable

---

## 📊 Response Status Codes

| Code | Meaning | Description |
|------|---------|-------------|
| 200 | OK | Request successful |
| 201 | Created | Resource created successfully |
| 400 | Bad Request | Invalid request data/validation error |
| 401 | Unauthorized | Missing or invalid authentication token |
| 403 | Forbidden | Authenticated but not authorized |
| 404 | Not Found | Resource doesn't exist |
| 500 | Server Error | Internal server error |

---

## 💡 Tips & Best Practices

### 1. Organize Your Workspace
- Create folders for different testing scenarios
- Duplicate requests for different test cases
- Use descriptive names for requests

### 2. Use Variables
- Store commonly used values as variables
- Use `{{variable}}` syntax in requests
- Keep sensitive data in environment variables

### 3. Save Examples
- Save successful responses as examples
- Helps document expected responses
- Useful for team collaboration

### 4. Add Descriptions
- Document what each request does
- Add notes about required fields
- Include example responses

### 5. Use Collections for CI/CD
- Export collection
- Run with Newman in CI pipeline
- Automate API testing

---

## 🎓 Learning Resources

### Postman Basics
- [Postman Learning Center](https://learning.postman.com/)
- [Sending Requests](https://learning.postman.com/docs/sending-requests/requests/)
- [Variables](https://learning.postman.com/docs/sending-requests/variables/)

### Advanced Topics
- [Pre-request Scripts](https://learning.postman.com/docs/writing-scripts/pre-request-scripts/)
- [Tests](https://learning.postman.com/docs/writing-scripts/test-scripts/)
- [Newman CLI](https://learning.postman.com/docs/running-collections/using-newman-cli/command-line-integration-with-newman/)

---

## 📞 Need Help?

- **Check Swagger UI**: http://localhost:3001/api
- **Read API Docs**: See `README.md` in this folder
- **Check Server Logs**: Look at terminal where API is running
- **Email Support**: info@factoryegypt.com

---

## ✅ Checklist

Before you start testing:

- [ ] Postman installed
- [ ] Collection imported (`postman-collection.json`)
- [ ] `baseUrl` variable set to `http://localhost:3001`
- [ ] API server running (`pnpm dev`)
- [ ] Logged in and got JWT token
- [ ] `jwt_token` variable set
- [ ] Collection saved
- [ ] Test request sent successfully

---

**Happy Testing! 🚀**

Last Updated: January 10, 2026
