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

| Layer | Technology | Purpose |
|-------|------------|---------|
| **Frontend (Public)** | Next.js 14+ (App Router) | SEO-optimized public website |
| **Frontend (Admin)** | Next.js 14+ (App Router) | Content management dashboard |
| **Backend API** | NestJS | RESTful API for data management |
| **Database** | PostgreSQL | Relational data storage |
| **ORM** | Prisma | Database access and migrations |
| **Styling** | Tailwind CSS | Utility-first CSS framework |
| **Monorepo** | Turborepo + PNPM | Build orchestration and caching |
| **Containerization** | Docker | Development and deployment |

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

# Database (DigitalOcean Managed PostgreSQL)
DATABASE_URL="postgresql://user:password@db-cluster.ondigitalocean.com:25060/factory_egypt?sslmode=require"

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

# DigitalOcean Spaces (S3-compatible storage)
DO_SPACES_ENDPOINT="https://nyc3.digitaloceanspaces.com"
DO_SPACES_KEY="your-spaces-key"
DO_SPACES_SECRET="your-spaces-secret"
DO_SPACES_BUCKET="factory-egypt-media"
DO_SPACES_CDN_URL="https://factory-egypt-media.nyc3.cdn.digitaloceanspaces.com"

# File Upload
MAX_FILE_SIZE="10485760"
```

---

## Port Assignments

| Application | Development Port | Production URL |
|------------|------------------|----------------|
| Web (Public) | 3000 | factoryegypt.com |
| API (NestJS) | 3001 | api.factoryegypt.com |
| Admin Dashboard | 3002 | admin.factoryegypt.com |
| PostgreSQL | 5432 | Managed by DigitalOcean |

---

## DigitalOcean Deployment Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     DigitalOcean Infrastructure                 │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────┐  │
│  │   App Platform   │  │   App Platform   │  │ App Platform │  │
│  │   (Next.js Web)  │  │  (Next.js Admin) │  │  (NestJS API)│  │
│  │                  │  │                  │  │              │  │
│  │ factoryegypt.com │  │ admin.factory... │  │ api.factory..│  │
│  └────────┬─────────┘  └────────┬─────────┘  └──────┬───────┘  │
│           │                     │                    │          │
│           └─────────────────────┼────────────────────┘          │
│                                 │                               │
│                    ┌────────────▼────────────┐                  │
│                    │  Managed PostgreSQL     │                  │
│                    │  (Database Cluster)     │                  │
│                    └─────────────────────────┘                  │
│                                                                 │
│                    ┌─────────────────────────┐                  │
│                    │   DigitalOcean Spaces   │                  │
│                    │   (Media Storage + CDN) │                  │
│                    └─────────────────────────┘                  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘

External Services:
  • Google Maps API (embedded maps)
  • Google Analytics (visitor tracking)
  • Google reCAPTCHA (spam protection)
  • SendGrid (transactional emails)
```

### Estimated DigitalOcean Costs (Monthly)

| Service | Tier | Estimated Cost |
|---------|------|----------------|
| App Platform (Web) | Basic | $5-12 |
| App Platform (Admin) | Basic | $5-12 |
| App Platform (API) | Basic | $5-12 |
| Managed PostgreSQL | Basic (1GB) | $15 |
| Spaces (Storage) | 250GB + CDN | $5 |
| **Total** | | **~$35-50/month** |

*Note: Costs may vary based on traffic and storage usage*
