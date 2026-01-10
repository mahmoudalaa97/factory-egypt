# Application Structure: Factory Egypt Website

## Monorepo Architecture with Turborepo

```
factory-egypt/
├── .github/
│   └── workflows/
│       ├── ci.yml                    # Continuous integration
│       └── deploy.yml                # Deployment pipeline
│
├── apps/
│   ├── web/                          # Next.js Public Website
│   │   ├── app/
│   │   │   ├── (public)/             # Public routes group
│   │   │   │   ├── page.tsx          # Home page
│   │   │   │   ├── services/
│   │   │   │   │   ├── page.tsx      # Services listing
│   │   │   │   │   └── [slug]/
│   │   │   │   │       └── page.tsx  # Service detail
│   │   │   │   ├── projects/
│   │   │   │   │   ├── page.tsx      # Projects gallery
│   │   │   │   │   └── [slug]/
│   │   │   │   │       └── page.tsx  # Project detail
│   │   │   │   ├── about/
│   │   │   │   │   └── page.tsx      # About us page
│   │   │   │   └── contact/
│   │   │   │       └── page.tsx      # Contact page
│   │   │   ├── layout.tsx            # Root layout
│   │   │   ├── globals.css           # Global styles
│   │   │   ├── sitemap.ts            # Dynamic sitemap
│   │   │   └── robots.ts             # Robots.txt
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── header.tsx        # Navigation header
│   │   │   │   ├── footer.tsx        # Site footer
│   │   │   │   └── mobile-nav.tsx    # Mobile navigation
│   │   │   ├── home/
│   │   │   │   ├── hero.tsx          # Hero section
│   │   │   │   ├── services-preview.tsx
│   │   │   │   ├── projects-featured.tsx
│   │   │   │   ├── clients-logos.tsx
│   │   │   │   ├── milestones.tsx
│   │   │   │   └── cta-section.tsx
│   │   │   ├── services/
│   │   │   │   ├── service-card.tsx
│   │   │   │   ├── service-grid.tsx
│   │   │   │   └── service-detail.tsx
│   │   │   ├── projects/
│   │   │   │   ├── project-card.tsx
│   │   │   │   ├── project-grid.tsx
│   │   │   │   ├── project-filter.tsx
│   │   │   │   └── project-gallery.tsx
│   │   │   ├── contact/
│   │   │   │   ├── contact-form.tsx
│   │   │   │   ├── contact-info.tsx
│   │   │   │   └── map-embed.tsx
│   │   │   └── ui/                   # Shared UI components
│   │   │       ├── button.tsx
│   │   │       ├── card.tsx
│   │   │       ├── image-gallery.tsx
│   │   │       └── loading.tsx
│   │   ├── lib/
│   │   │   ├── api.ts                # API client
│   │   │   └── utils.ts              # Utility functions
│   │   ├── public/
│   │   │   ├── images/
│   │   │   └── fonts/
│   │   ├── next.config.js
│   │   ├── tailwind.config.ts
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   ├── admin/                        # Next.js Admin Dashboard
│   │   ├── app/
│   │   │   ├── (auth)/
│   │   │   │   ├── login/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── forgot-password/
│   │   │   │       └── page.tsx
│   │   │   ├── (dashboard)/
│   │   │   │   ├── layout.tsx        # Dashboard layout with sidebar
│   │   │   │   ├── page.tsx          # Dashboard overview
│   │   │   │   ├── services/
│   │   │   │   │   ├── page.tsx      # Services list
│   │   │   │   │   ├── new/
│   │   │   │   │   │   └── page.tsx  # Create service
│   │   │   │   │   └── [id]/
│   │   │   │   │       └── page.tsx  # Edit service
│   │   │   │   ├── projects/
│   │   │   │   │   ├── page.tsx      # Projects list
│   │   │   │   │   ├── new/
│   │   │   │   │   │   └── page.tsx  # Create project
│   │   │   │   │   └── [id]/
│   │   │   │   │       └── page.tsx  # Edit project
│   │   │   │   ├── content/
│   │   │   │   │   ├── home/
│   │   │   │   │   │   └── page.tsx  # Edit home content
│   │   │   │   │   ├── about/
│   │   │   │   │   │   └── page.tsx  # Edit about content
│   │   │   │   │   └── contact/
│   │   │   │   │       └── page.tsx  # Edit contact info
│   │   │   │   ├── inquiries/
│   │   │   │   │   ├── page.tsx      # Contact submissions
│   │   │   │   │   └── [id]/
│   │   │   │   │       └── page.tsx  # View submission
│   │   │   │   ├── media/
│   │   │   │   │   └── page.tsx      # Media library
│   │   │   │   ├── clients/
│   │   │   │   │   └── page.tsx      # Manage client logos
│   │   │   │   ├── milestones/
│   │   │   │   │   └── page.tsx      # Manage milestones
│   │   │   │   ├── seo/
│   │   │   │   │   └── page.tsx      # SEO settings
│   │   │   │   └── settings/
│   │   │   │       ├── page.tsx      # General settings
│   │   │   │       └── users/
│   │   │   │           └── page.tsx  # User management
│   │   │   └── layout.tsx
│   │   ├── components/
│   │   │   ├── dashboard/
│   │   │   │   ├── sidebar.tsx
│   │   │   │   ├── header.tsx
│   │   │   │   └── stats-card.tsx
│   │   │   ├── forms/
│   │   │   │   ├── service-form.tsx
│   │   │   │   ├── project-form.tsx
│   │   │   │   ├── content-editor.tsx
│   │   │   │   └── image-upload.tsx
│   │   │   └── tables/
│   │   │       ├── data-table.tsx
│   │   │       └── pagination.tsx
│   │   ├── lib/
│   │   │   ├── auth.ts               # Auth utilities
│   │   │   └── api.ts                # Admin API client
│   │   ├── next.config.js
│   │   ├── tailwind.config.ts
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   └── api/                          # NestJS Backend API
│       ├── src/
│       │   ├── main.ts               # Application entry
│       │   ├── app.module.ts         # Root module
│       │   ├── config/
│       │   │   ├── database.config.ts
│       │   │   ├── jwt.config.ts
│       │   │   └── app.config.ts
│       │   ├── common/
│       │   │   ├── decorators/
│       │   │   │   ├── roles.decorator.ts
│       │   │   │   └── public.decorator.ts
│       │   │   ├── guards/
│       │   │   │   ├── jwt-auth.guard.ts
│       │   │   │   └── roles.guard.ts
│       │   │   ├── interceptors/
│       │   │   │   └── transform.interceptor.ts
│       │   │   ├── filters/
│       │   │   │   └── http-exception.filter.ts
│       │   │   └── dto/
│       │   │       └── pagination.dto.ts
│       │   ├── modules/
│       │   │   ├── auth/
│       │   │   │   ├── auth.module.ts
│       │   │   │   ├── auth.controller.ts
│       │   │   │   ├── auth.service.ts
│       │   │   │   ├── strategies/
│       │   │   │   │   ├── jwt.strategy.ts
│       │   │   │   │   └── local.strategy.ts
│       │   │   │   └── dto/
│       │   │   │       ├── login.dto.ts
│       │   │   │       └── register.dto.ts
│       │   │   ├── users/
│       │   │   │   ├── users.module.ts
│       │   │   │   ├── users.controller.ts
│       │   │   │   ├── users.service.ts
│       │   │   │   ├── entities/
│       │   │   │   │   └── user.entity.ts
│       │   │   │   └── dto/
│       │   │   │       ├── create-user.dto.ts
│       │   │   │       └── update-user.dto.ts
│       │   │   ├── services/
│       │   │   │   ├── services.module.ts
│       │   │   │   ├── services.controller.ts
│       │   │   │   ├── services.service.ts
│       │   │   │   ├── entities/
│       │   │   │   │   └── service.entity.ts
│       │   │   │   └── dto/
│       │   │   │       ├── create-service.dto.ts
│       │   │   │       └── update-service.dto.ts
│       │   │   ├── projects/
│       │   │   │   ├── projects.module.ts
│       │   │   │   ├── projects.controller.ts
│       │   │   │   ├── projects.service.ts
│       │   │   │   ├── entities/
│       │   │   │   │   └── project.entity.ts
│       │   │   │   └── dto/
│       │   │   │       ├── create-project.dto.ts
│       │   │   │       └── update-project.dto.ts
│       │   │   ├── content/
│       │   │   │   ├── content.module.ts
│       │   │   │   ├── content.controller.ts
│       │   │   │   ├── content.service.ts
│       │   │   │   ├── entities/
│       │   │   │   │   ├── page-content.entity.ts
│       │   │   │   │   ├── milestone.entity.ts
│       │   │   │   │   └── client.entity.ts
│       │   │   │   └── dto/
│       │   │   ├── contact/
│       │   │   │   ├── contact.module.ts
│       │   │   │   ├── contact.controller.ts
│       │   │   │   ├── contact.service.ts
│       │   │   │   ├── entities/
│       │   │   │   │   └── contact-submission.entity.ts
│       │   │   │   └── dto/
│       │   │   │       └── create-contact.dto.ts
│       │   │   ├── media/
│       │   │   │   ├── media.module.ts
│       │   │   │   ├── media.controller.ts
│       │   │   │   ├── media.service.ts
│       │   │   │   ├── entities/
│       │   │   │   │   └── media.entity.ts
│       │   │   │   └── dto/
│       │   │   └── seo/
│       │   │       ├── seo.module.ts
│       │   │       ├── seo.controller.ts
│       │   │       └── seo.service.ts
│       │   └── database/
│       │       ├── migrations/
│       │       └── seeds/
│       │           └── initial-seed.ts
│       ├── test/
│       │   ├── app.e2e-spec.ts
│       │   └── jest-e2e.json
│       ├── nest-cli.json
│       ├── tsconfig.json
│       ├── tsconfig.build.json
│       └── package.json
│
├── packages/
│   ├── ui/                           # Shared UI Components
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── button.tsx
│   │   │   │   ├── input.tsx
│   │   │   │   ├── modal.tsx
│   │   │   │   ├── toast.tsx
│   │   │   │   └── index.ts
│   │   │   ├── styles/
│   │   │   │   └── globals.css
│   │   │   └── index.ts
│   │   ├── tailwind.config.ts
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   ├── types/                        # Shared TypeScript Types
│   │   ├── src/
│   │   │   ├── entities/
│   │   │   │   ├── service.ts
│   │   │   │   ├── project.ts
│   │   │   │   ├── user.ts
│   │   │   │   ├── media.ts
│   │   │   │   ├── content.ts
│   │   │   │   └── contact.ts
│   │   │   ├── api/
│   │   │   │   ├── requests.ts
│   │   │   │   └── responses.ts
│   │   │   └── index.ts
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   ├── utils/                        # Shared Utilities
│   │   ├── src/
│   │   │   ├── validation.ts
│   │   │   ├── formatting.ts
│   │   │   ├── constants.ts
│   │   │   └── index.ts
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   ├── config/                       # Shared Configurations
│   │   ├── eslint/
│   │   │   └── index.js
│   │   ├── typescript/
│   │   │   └── base.json
│   │   └── tailwind/
│   │       └── base.config.ts
│   │
│   └── database/                     # Database Schema & Migrations
│       ├── prisma/
│       │   ├── schema.prisma         # Prisma schema
│       │   └── migrations/
│       ├── tsconfig.json
│       └── package.json
│
├── docker/
│   ├── docker-compose.yml            # Local development
│   ├── docker-compose.prod.yml       # Production
│   ├── Dockerfile.web                # Web app Dockerfile
│   ├── Dockerfile.admin              # Admin Dockerfile
│   └── Dockerfile.api                # API Dockerfile
│
├── docs/
│   ├── setup.md                      # Setup instructions
│   ├── deployment.md                 # Deployment guide
│   └── api.md                        # API documentation
│
├── specs/                            # Feature specifications
│   └── 1-factory-egypt-landing/
│       ├── spec.md
│       ├── app-structure.md
│       └── checklists/
│
├── turbo.json                        # Turborepo configuration
├── package.json                      # Root package.json
├── pnpm-workspace.yaml               # PNPM workspace config
├── .env.example                      # Environment template
├── .gitignore
├── .prettierrc
├── .eslintrc.js
└── README.md
```

---

## Technology Stack Summary

| Layer                 | Technology               | Purpose                         |
| --------------------- | ------------------------ | ------------------------------- |
| **Frontend (Public)** | Next.js 14+ (App Router) | SEO-optimized public website    |
| **Frontend (Admin)**  | Next.js 14+ (App Router) | Content management dashboard    |
| **Backend API**       | NestJS                   | RESTful API for data management |
| **Database**          | PostgreSQL               | Relational data storage         |
| **ORM**               | Prisma                   | Database access and migrations  |
| **Styling**           | Tailwind CSS             | Utility-first CSS framework     |
| **Monorepo**          | Turborepo + PNPM         | Build orchestration and caching |
| **Containerization**  | Docker                   | Development and deployment      |

---

## Database Schema (PostgreSQL + Prisma)

```prisma
// packages/database/prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum UserRole {
  ADMIN
  SUPER_ADMIN
}

enum Status {
  DRAFT
  PUBLISHED
  ARCHIVED
}

enum SubmissionStatus {
  NEW
  READ
  ARCHIVED
}

model User {
  id        String   @id @default(cuid())
  email     String   @unique
  password  String
  name      String
  role      UserRole @default(ADMIN)
  avatar    String?
  isActive  Boolean  @default(true)
  lastLogin DateTime?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  media        Media[]
  pageContents PageContent[]
}

model Service {
  id          String   @id @default(cuid())
  title       String
  slug        String   @unique
  description String   @db.Text
  features    String[] // Array of feature strings
  icon        String?
  thumbnail   String?
  images      String[] // Array of image URLs
  order       Int      @default(0)
  status      Status   @default(DRAFT)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  projects    Project[] @relation("ProjectServices")
}

model Project {
  id          String   @id @default(cuid())
  title       String
  slug        String   @unique
  client      String?
  description String   @db.Text
  year        Int
  featured    Boolean  @default(false)
  thumbnail   String?
  images      String[] // Array of image URLs
  status      Status   @default(DRAFT)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  services    Service[] @relation("ProjectServices")
}

model ContactSubmission {
  id        String           @id @default(cuid())
  name      String
  email     String
  phone     String?
  company   String?
  subject   String
  message   String           @db.Text
  status    SubmissionStatus @default(NEW)
  ipAddress String?
  readAt    DateTime?
  createdAt DateTime         @default(now())
}

model Media {
  id           String   @id @default(cuid())
  filename     String
  originalName String
  path         String
  mimeType     String
  size         Int
  width        Int?
  height       Int?
  altText      String?
  folder       String   @default("general")
  createdAt    DateTime @default(now())

  uploadedBy   User?    @relation(fields: [uploadedById], references: [id])
  uploadedById String?
}

model PageContent {
  id          String   @id @default(cuid())
  page        String   // home, about, services, contact
  section     String   // hero, intro, etc.
  content     Json     // Flexible JSON content
  metaTitle   String?
  metaDesc    String?  @db.Text
  ogImage     String?
  updatedAt   DateTime @updatedAt

  updatedBy   User?    @relation(fields: [updatedById], references: [id])
  updatedById String?

  @@unique([page, section])
}

model Milestone {
  id          String  @id @default(cuid())
  year        Int
  title       String
  description String  @db.Text
  order       Int     @default(0)
  isVisible   Boolean @default(true)
}

model Client {
  id        String  @id @default(cuid())
  name      String
  logo      String
  website   String?
  order     Int     @default(0)
  isVisible Boolean @default(true)
}

model SeoSettings {
  id              String  @id @default(cuid())
  page            String  @unique
  metaTitle       String
  metaDescription String  @db.Text
  ogImage         String?
  keywords        String[]
}
```

---

## API Endpoints Structure

### Public Endpoints (No Auth Required)

```
GET  /api/services              # List all published services
GET  /api/services/:slug        # Get service by slug
GET  /api/projects              # List published projects (with filters)
GET  /api/projects/:slug        # Get project by slug
GET  /api/content/:page         # Get page content (home, about, contact)
GET  /api/clients               # Get visible client logos
GET  /api/milestones            # Get visible milestones
POST /api/contact               # Submit contact form
```

### Admin Endpoints (Auth Required)

```
# Auth
POST /api/auth/login            # Login
POST /api/auth/logout           # Logout
POST /api/auth/refresh          # Refresh token
POST /api/auth/forgot-password  # Request password reset
POST /api/auth/reset-password   # Reset password

# Services
GET    /api/admin/services      # List all services
POST   /api/admin/services      # Create service
GET    /api/admin/services/:id  # Get service
PATCH  /api/admin/services/:id  # Update service
DELETE /api/admin/services/:id  # Delete service

# Projects
GET    /api/admin/projects      # List all projects
POST   /api/admin/projects      # Create project
GET    /api/admin/projects/:id  # Get project
PATCH  /api/admin/projects/:id  # Update project
DELETE /api/admin/projects/:id  # Delete project

# Content
GET   /api/admin/content        # List all page content
GET   /api/admin/content/:page  # Get page content
PATCH /api/admin/content/:page  # Update page content

# Contact Submissions
GET   /api/admin/inquiries           # List submissions
GET   /api/admin/inquiries/:id       # Get submission
PATCH /api/admin/inquiries/:id       # Update status
GET   /api/admin/inquiries/export    # Export CSV

# Media
GET    /api/admin/media         # List media
POST   /api/admin/media         # Upload media
DELETE /api/admin/media/:id     # Delete media

# Clients
GET    /api/admin/clients       # List clients
POST   /api/admin/clients       # Create client
PATCH  /api/admin/clients/:id   # Update client
DELETE /api/admin/clients/:id   # Delete client

# Milestones
GET    /api/admin/milestones       # List milestones
POST   /api/admin/milestones       # Create milestone
PATCH  /api/admin/milestones/:id   # Update milestone
DELETE /api/admin/milestones/:id   # Delete milestone

# SEO
GET   /api/admin/seo            # Get all SEO settings
PATCH /api/admin/seo/:page      # Update page SEO

# Users (Super Admin)
GET    /api/admin/users         # List users
POST   /api/admin/users         # Create user
PATCH  /api/admin/users/:id     # Update user
DELETE /api/admin/users/:id     # Delete user
```

---

## Turborepo Configuration

```json
// turbo.json
{
  "$schema": "https://turbo.build/schema.json",
  "globalDependencies": ["**/.env.*local"],
  "pipeline": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": [".next/**", "!.next/cache/**", "dist/**"]
    },
    "lint": {
      "dependsOn": ["^build"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    },
    "db:generate": {
      "cache": false
    },
    "db:push": {
      "cache": false
    }
  }
}
```

---

## Development Commands

```bash
# Install dependencies
pnpm install

# Start all apps in development
pnpm dev

# Start specific app
pnpm dev --filter=web
pnpm dev --filter=admin
pnpm dev --filter=api

# Build all apps
pnpm build

# Run database migrations
pnpm db:migrate

# Generate Prisma client
pnpm db:generate

# Seed database
pnpm db:seed

# Lint all packages
pnpm lint

# Run tests
pnpm test
```

---

## Environment Variables

```env
# .env.example

# Database (Self-hosted PostgreSQL on VPS)
DATABASE_URL="postgresql://factory_user:your-secure-password@localhost:5432/factory_egypt"

# JWT
JWT_SECRET="your-secret-key"
JWT_EXPIRES_IN="7d"

# App URLs
NEXT_PUBLIC_API_URL="https://api.factoryegypt.com"
NEXT_PUBLIC_WEB_URL="https://factoryegypt.com"
NEXT_PUBLIC_ADMIN_URL="https://admin.factoryegypt.com"

# Email (SendGrid)
SENDGRID_API_KEY="your-sendgrid-api-key"
EMAIL_FROM="noreply@factoryegypt.com"

# Google Services
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY="your-google-maps-api-key"
NEXT_PUBLIC_GA_MEASUREMENT_ID="G-XXXXXXXXXX"
RECAPTCHA_SECRET_KEY="your-recaptcha-secret"
NEXT_PUBLIC_RECAPTCHA_SITE_KEY="your-recaptcha-site-key"

# File Upload (Local Storage)
UPLOAD_DIR="/var/www/factory-egypt/uploads"
MAX_FILE_SIZE="10485760"
STATIC_URL="https://factoryegypt.com/uploads"

# PM2 / Node Environment
NODE_ENV="production"
PORT_WEB=3000
PORT_ADMIN=3002
PORT_API=3001
```

---

## Port Assignments

| Application     | Development Port | Production Port | Domain                 |
| --------------- | ---------------- | --------------- | ---------------------- |
| Web (Public)    | 3000             | 3000            | factoryegypt.com       |
| API (NestJS)    | 3001             | 3001            | api.factoryegypt.com   |
| Admin Dashboard | 3002             | 3002            | admin.factoryegypt.com |
| PostgreSQL      | 5432             | 5432            | localhost (internal)   |
| Nginx           | -                | 80/443          | Reverse proxy          |

---

## Hostinger VPS Deployment Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     Hostinger VPS Server                        │
│              (Ubuntu 22.04 LTS - Recommended 2GB+ RAM)          │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                      Nginx (Port 80/443)                 │   │
│  │              Reverse Proxy + SSL Termination             │   │
│  │                   + Static File Serving                  │   │
│  └────────┬─────────────────┬─────────────────┬────────────┘   │
│           │                 │                 │                 │
│           ▼                 ▼                 ▼                 │
│  ┌────────────────┐ ┌────────────────┐ ┌────────────────┐      │
│  │   PM2 Process  │ │   PM2 Process  │ │   PM2 Process  │      │
│  │   Next.js Web  │ │ Next.js Admin  │ │  NestJS API    │      │
│  │   (Port 3000)  │ │  (Port 3002)   │ │  (Port 3001)   │      │
│  └────────────────┘ └────────────────┘ └────────┬───────┘      │
│                                                  │               │
│                              ┌───────────────────▼─────────┐    │
│                              │   PostgreSQL (Port 5432)    │    │
│                              │   (Local Database)          │    │
│                              └─────────────────────────────┘    │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │                    Local File Storage                    │   │
│  │              /var/www/factory-egypt/uploads              │   │
│  │              (Served via Nginx static files)             │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

External Services:
  • Google Maps API (embedded maps)
  • Google Analytics (visitor tracking)
  • Google reCAPTCHA (spam protection)
  • SendGrid (transactional emails)
  • Let's Encrypt (SSL certificates via Certbot)
```

---

## PM2 Ecosystem Configuration

```javascript
// ecosystem.config.js
module.exports = {
  apps: [
    {
      name: "factory-web",
      cwd: "./apps/web",
      script: "node_modules/next/dist/bin/next",
      args: "start",
      env: {
        PORT: 3000,
        NODE_ENV: "production",
      },
      instances: 1,
      exec_mode: "fork",
      watch: false,
      max_memory_restart: "500M",
    },
    {
      name: "factory-admin",
      cwd: "./apps/admin",
      script: "node_modules/next/dist/bin/next",
      args: "start",
      env: {
        PORT: 3002,
        NODE_ENV: "production",
      },
      instances: 1,
      exec_mode: "fork",
      watch: false,
      max_memory_restart: "500M",
    },
    {
      name: "factory-api",
      cwd: "./apps/api",
      script: "dist/main.js",
      env: {
        PORT: 3001,
        NODE_ENV: "production",
      },
      instances: 1,
      exec_mode: "fork",
      watch: false,
      max_memory_restart: "500M",
    },
  ],
};
```

---

## Nginx Configuration

```nginx
# /etc/nginx/sites-available/factoryegypt.com

# Main website
server {
    listen 80;
    listen 443 ssl http2;
    server_name factoryegypt.com www.factoryegypt.com;

    ssl_certificate /etc/letsencrypt/live/factoryegypt.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/factoryegypt.com/privkey.pem;

    # Static uploads
    location /uploads {
        alias /var/www/factory-egypt/uploads;
        expires 30d;
        add_header Cache-Control "public, immutable";
    }

    # Next.js app
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# Admin dashboard
server {
    listen 80;
    listen 443 ssl http2;
    server_name admin.factoryegypt.com;

    ssl_certificate /etc/letsencrypt/live/factoryegypt.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/factoryegypt.com/privkey.pem;

    location / {
        proxy_pass http://localhost:3002;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# API
server {
    listen 80;
    listen 443 ssl http2;
    server_name api.factoryegypt.com;

    ssl_certificate /etc/letsencrypt/live/factoryegypt.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/factoryegypt.com/privkey.pem;

    client_max_body_size 10M;

    location / {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## VPS Server Setup Commands

```bash
# 1. Update system
sudo apt update && sudo apt upgrade -y

# 2. Install Node.js 20 LTS
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# 3. Install PM2 globally
sudo npm install -g pm2

# 4. Install PostgreSQL
sudo apt install -y postgresql postgresql-contrib

# 5. Install Nginx
sudo apt install -y nginx

# 6. Install Certbot for SSL
sudo apt install -y certbot python3-certbot-nginx

# 7. Install pnpm
npm install -g pnpm

# 8. Create app directory
sudo mkdir -p /var/www/factory-egypt
sudo chown -R $USER:$USER /var/www/factory-egypt

# 9. Setup PostgreSQL database
sudo -u postgres psql -c "CREATE USER factory_user WITH PASSWORD 'your-secure-password';"
sudo -u postgres psql -c "CREATE DATABASE factory_egypt OWNER factory_user;"

# 10. SSL Certificate
sudo certbot --nginx -d factoryegypt.com -d www.factoryegypt.com -d admin.factoryegypt.com -d api.factoryegypt.com

# 11. PM2 startup script (run on boot)
pm2 startup
pm2 save
```

---

## Deployment Script

```bash
#!/bin/bash
# deploy.sh - Run on VPS or via GitHub Actions SSH

cd /var/www/factory-egypt

# Pull latest changes
git pull origin main

# Install dependencies
pnpm install

# Generate Prisma client
pnpm db:generate

# Run migrations
pnpm db:migrate

# Build all apps
pnpm build

# Restart PM2 processes (zero-downtime)
pm2 reload ecosystem.config.js

echo "Deployment complete!"
```

---

## Estimated Hostinger VPS Costs (Monthly)

| Service            | Tier                              | Estimated Cost   |
| ------------------ | --------------------------------- | ---------------- |
| Hostinger VPS      | KVM 2 (2GB RAM, 2 vCPU, 80GB SSD) | ~$8-12           |
| Domain (if needed) | .com                              | ~$10/year        |
| **Total**          |                                   | **~$8-12/month** |

_Note: Significantly more cost-effective than managed platforms. Requires server management knowledge._

---

## Recommended VPS Specifications

| Resource  | Minimum          | Recommended      |
| --------- | ---------------- | ---------------- |
| RAM       | 2GB              | 4GB              |
| vCPU      | 2 cores          | 4 cores          |
| Storage   | 40GB SSD         | 80GB SSD         |
| Bandwidth | 2TB              | 4TB              |
| OS        | Ubuntu 22.04 LTS | Ubuntu 22.04 LTS |
