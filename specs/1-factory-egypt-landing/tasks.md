# Task Breakdown: Factory Egypt Corporate Website

**Feature ID**: 1-factory-egypt-landing  
**Created**: January 8, 2026  
**Total Estimated Hours**: ~160 hours (4-5 weeks)

---

## Task Overview

| Phase                    | Tasks  | Hours     | Status         |
| ------------------------ | ------ | --------- | -------------- |
| Phase 1: Foundation      | 7      | 17h       | ✅ Complete    |
| Phase 2: Backend API     | 11     | 40h       | ✅ Complete    |
| Phase 3: Public Website  | 11     | 48h       | ✅ Complete    |
| Phase 4: Admin Dashboard | 12     | 44h       | ✅ Complete    |
| Phase 5: Integration     | 8      | 28h       | ✅ Complete    |
| Phase 6: Deployment      | 10     | 25h       | ⬜ Not Started |
| **Total**                | **59** | **~160h** |                |

---

## Phase 1: Foundation

### P1-001: Initialize Turborepo Monorepo

**Priority**: 🔴 High | **Estimate**: 2h | **Dependencies**: None

**Description**: Set up the monorepo structure with Turborepo and PNPM workspaces.

**Tasks**:

- [x] Create root `package.json` with workspaces configuration
- [x] Initialize Turborepo with `turbo.json`
- [x] Create `pnpm-workspace.yaml`
- [x] Set up apps directory structure (`web`, `admin`, `api`)
- [x] Set up packages directory (`ui`, `types`, `utils`, `config`, `database`)
- [x] Configure root scripts (dev, build, lint, test)
- [x] Add `.gitignore` with Node.js and IDE patterns

**Acceptance Criteria**:

- `pnpm install` runs without errors
- `pnpm dev` starts placeholder apps
- Turborepo caching works

---

### P1-002: Create Shared Packages

**Priority**: 🔴 High | **Estimate**: 3h | **Dependencies**: P1-001

**Description**: Set up shared packages for types, utilities, UI components, and configurations.

**Tasks**:

- [x] Create `packages/types` with entity interfaces
- [x] Create `packages/utils` with common utilities
- [x] Create `packages/ui` with base UI components and Tailwind setup
- [x] Create `packages/config` with shared ESLint, TypeScript, Tailwind configs
- [x] Export packages properly with `package.json` exports field
- [x] Test package imports work across apps

**Acceptance Criteria**:

- Types importable as `@factory-egypt/types`
- Utils importable as `@factory-egypt/utils`
- UI components importable as `@factory-egypt/ui`
- Configs extend properly in apps

---

### P1-003: Set Up Prisma Schema

**Priority**: 🔴 High | **Estimate**: 4h | **Dependencies**: P1-001

**Description**: Create the complete database schema with Prisma.

**Tasks**:

- [x] Create `packages/database` with Prisma setup
- [x] Define User model with roles
- [x] Define Service model with all fields
- [x] Define Project model with Service relation
- [x] Define ContactSubmission model
- [x] Define Media model
- [x] Define PageContent model
- [x] Define Milestone model
- [x] Define Client model
- [x] Define SeoSettings model
- [x] Create initial migration
- [x] Test migration on local PostgreSQL

**Acceptance Criteria**:

- `pnpm db:migrate` creates all tables
- `pnpm db:generate` generates Prisma client
- All relationships work correctly

---

### P1-004: Configure Code Quality Tools

**Priority**: 🟡 Medium | **Estimate**: 2h | **Dependencies**: P1-002

**Description**: Set up ESLint, Prettier, and TypeScript configurations.

**Tasks**:

- [x] Create shared ESLint config for TypeScript + React
- [x] Create shared Prettier config
- [x] Create base `tsconfig.json` for packages
- [x] Create Next.js specific `tsconfig.json` for apps
- [x] Create NestJS specific `tsconfig.json` for API
- [x] Add pre-commit hook with Husky + lint-staged
- [x] Test lint and format commands

**Acceptance Criteria**:

- `pnpm lint` checks all packages
- `pnpm format` formats code consistently
- Pre-commit hook prevents bad commits

---

### P1-005: Set Up Docker Development

**Priority**: 🟡 Medium | **Estimate**: 2h | **Dependencies**: P1-003

**Description**: Create Docker Compose for local development.

**Tasks**:

- [x] Create `docker-compose.yml` for PostgreSQL
- [x] Add Adminer/pgAdmin for database UI (optional)
- [x] Create `.dockerignore`
- [x] Document Docker setup in README
- [x] Test database connection from apps

**Acceptance Criteria**:

- `docker-compose up -d` starts PostgreSQL
- Apps connect to containerized database
- Data persists between restarts

---

### P1-006: Environment Configuration

**Priority**: 🔴 High | **Estimate**: 1h | **Dependencies**: P1-001

**Description**: Set up environment variable management.

**Tasks**:

- [x] Create root `.env.example`
- [x] Create app-specific `.env.example` files
- [x] Set up environment validation (zod or similar)
- [x] Document all required variables
- [x] Add `.env*` to `.gitignore`

**Acceptance Criteria**:

- Clear documentation of all env vars
- Apps fail fast on missing required vars
- No secrets in repository

---

### P1-007: Database Seeding

**Priority**: 🔴 High | **Estimate**: 3h | **Dependencies**: P1-003

**Description**: Create database seeding script with initial data.

**Tasks**:

- [x] Create seed script in `packages/database`
- [x] Seed Super Admin user (admin@admin.com)
- [x] Seed 5 initial Services with descriptions
- [x] Seed 5 Milestones (2016-2024)
- [x] Seed 7 Client logos
- [x] Seed default PageContent for home, about, contact
- [x] Seed default SeoSettings
- [x] Add idempotent seeding (upsert)

**Acceptance Criteria**:

- `pnpm db:seed` populates all initial data
- Running seed twice doesn't duplicate data
- Admin can login after seeding

---

## Phase 2: Backend API

### P2-001: NestJS Project Setup

**Priority**: 🔴 High | **Estimate**: 2h | **Dependencies**: P1-001, P1-003

**Description**: Initialize NestJS application with modular structure.

**Tasks**:

- [x] Create NestJS app in `apps/api`
- [x] Configure Prisma integration
- [x] Set up ConfigModule for environment
- [x] Create common module (decorators, guards, interceptors, filters)
- [x] Set up global validation pipe
- [x] Configure CORS for web and admin origins
- [x] Add Swagger/OpenAPI documentation

**Acceptance Criteria**:

- API starts on port 3001
- Swagger docs available at /api
- Prisma client accessible in services

---

### P2-002: Authentication Module

**Priority**: 🔴 High | **Estimate**: 6h | **Dependencies**: P2-001

**Description**: Implement JWT authentication with refresh tokens.

**Tasks**:

- [x] Create auth module with controller and service
- [x] Implement local strategy (email/password)
- [x] Implement JWT strategy
- [x] Create login endpoint with token generation
- [x] Create logout endpoint (blacklist token or cookie clear)
- [x] Create refresh token endpoint
- [x] Implement forgot password (generate reset token)
- [x] Implement reset password (validate token, update password)
- [x] Add password hashing with bcrypt
- [x] Create JwtAuthGuard for protected routes

**Acceptance Criteria**:

- Login returns access token + sets refresh cookie
- Protected routes require valid JWT
- Password reset flow works end-to-end
- Invalid credentials return 401

---

### P2-003: Users Module

**Priority**: 🔴 High | **Estimate**: 4h | **Dependencies**: P2-002

**Description**: Implement user management for admin accounts.

**Tasks**:

- [x] Create users module
- [x] Implement list users (Super Admin only)
- [x] Implement create user (Super Admin only)
- [x] Implement update user
- [x] Implement delete user (Super Admin only)
- [x] Implement get current user profile
- [x] Implement update own profile
- [x] Create RolesGuard for authorization

**Acceptance Criteria**:

- Only Super Admin can manage users
- Users can update own profile
- Passwords are never returned in responses
- Roles are enforced correctly

---

### P2-004: Services Module

**Priority**: 🔴 High | **Estimate**: 4h | **Dependencies**: P2-001

**Description**: Implement CRUD for service categories.

**Tasks**:

- [x] Create services module
- [x] Implement public list (published only, ordered)
- [x] Implement public get by slug (with related projects)
- [x] Implement admin list (all statuses)
- [x] Implement create service (auto-generate slug)
- [x] Implement update service
- [x] Implement delete service (check for projects first)
- [x] Add validation for all inputs

**Acceptance Criteria**:

- Public sees only published services
- Slug auto-generated from title
- Cannot delete service with projects
- Order field controls display order

---

### P2-005: Projects Module

**Priority**: 🔴 High | **Estimate**: 5h | **Dependencies**: P2-004

**Description**: Implement CRUD for portfolio projects.

**Tasks**:

- [x] Create projects module
- [x] Implement public list (published, with pagination)
- [x] Implement public filtering (by service, year)
- [x] Implement public get by slug (with services)
- [x] Implement admin list (all statuses)
- [x] Implement create project (with service assignment)
- [x] Implement update project
- [x] Implement delete/archive project
- [x] Implement featured project toggle

**Acceptance Criteria**:

- Public sees only published projects
- Filtering by service works correctly
- Many-to-many with services works
- Featured flag works for homepage

---

### P2-006: Content Module

**Priority**: 🔴 High | **Estimate**: 4h | **Dependencies**: P2-001

**Description**: Implement page content, milestones, and clients management.

**Tasks**:

- [x] Create content module
- [x] Implement get page content (public, by page name)
- [x] Implement update page content (admin)
- [x] Implement milestones CRUD (admin)
- [x] Implement public milestones list (visible only)
- [x] Implement clients CRUD (admin)
- [x] Implement public clients list (visible only)
- [x] Support JSON content structure

**Acceptance Criteria**:

- Page content returns all sections for a page
- Milestones ordered by year or custom order
- Clients ordered by custom order
- Visibility toggle works

---

### P2-007: Contact Module

**Priority**: 🔴 High | **Estimate**: 3h | **Dependencies**: P2-001

**Description**: Implement contact form submissions.

**Tasks**:

- [x] Create contact module
- [x] Implement public submit (with reCAPTCHA validation)
- [x] Send email notification to admin
- [x] Implement admin list (with filtering, pagination)
- [x] Implement admin get single submission
- [x] Implement status update (new → read → archived)
- [x] Implement CSV export
- [x] Store IP address for spam tracking

**Acceptance Criteria**:

- Form submissions stored with timestamp
- Email sent on new submission
- Status workflow works
- CSV export includes all fields

---

### P2-008: Media Module

**Priority**: 🔴 High | **Estimate**: 5h | **Dependencies**: P2-001

**Description**: Implement file upload and media library.

**Tasks**:

- [x] Create media module
- [x] Configure Multer for file uploads
- [x] Implement image upload with Sharp optimization
- [x] Generate thumbnails automatically
- [x] Convert to WebP when possible
- [x] Implement list media (with folder filtering)
- [x] Implement delete media (remove file + record)
- [x] Implement update alt text
- [x] Add file type and size validation

**Acceptance Criteria**:

- Images optimized on upload
- Thumbnails generated
- Files stored in organized folders
- Only allowed types accepted
- Max 10MB per file

---

### P2-009: SEO Module

**Priority**: 🟡 Medium | **Estimate**: 2h | **Dependencies**: P2-001

**Description**: Implement SEO settings management.

**Tasks**:

- [x] Create SEO module
- [x] Implement get all SEO settings
- [x] Implement get by page
- [x] Implement update page SEO
- [x] Support keywords array

**Acceptance Criteria**:

- Each page has editable SEO settings
- Keywords stored as array
- OG image URL stored

---

### P2-010: API Validation & Error Handling

**Priority**: 🔴 High | **Estimate**: 3h | **Dependencies**: P2-001 to P2-009

**Description**: Implement comprehensive validation and error handling.

**Tasks**:

- [x] Create DTOs with class-validator for all inputs
- [x] Implement global exception filter
- [x] Create custom exceptions (NotFound, Forbidden, etc.)
- [x] Add request logging
- [x] Implement response transformation interceptor
- [x] Document error response format

**Acceptance Criteria**:

- All inputs validated with clear messages
- Consistent error response format
- 404 for not found resources
- 403 for forbidden actions
- Requests logged for debugging

---

### P2-011: Rate Limiting & Security

**Priority**: 🟡 Medium | **Estimate**: 2h | **Dependencies**: P2-001

**Description**: Add rate limiting and security middleware.

**Tasks**:

- [x] Implement rate limiting (ThrottlerModule)
- [x] Configure limits per endpoint type
- [x] Add Helmet for security headers
- [x] Configure CSRF protection for mutations
- [x] Add request sanitization
- [x] Implement brute force protection on login

**Acceptance Criteria**:

- Contact form: 5 submissions/hour per IP
- Login: 5 attempts/minute per IP
- Security headers set correctly
- No XSS vulnerabilities

---

## Phase 3: Public Website

### P3-001: Next.js App Setup

**Priority**: 🔴 High | **Estimate**: 2h | **Dependencies**: P1-002

**Description**: Initialize Next.js public website with App Router.

**Tasks**:

- [x] Create Next.js app in `apps/web`
- [x] Configure Tailwind CSS
- [x] Set up API client for backend calls
- [x] Configure next.config.js (images, env)
- [x] Create app/layout.tsx with metadata
- [x] Set up fonts (brand-appropriate)
- [x] Create loading.tsx and error.tsx

**Acceptance Criteria**:

- App starts on port 3000
- Tailwind styles working
- API client can fetch data
- Fonts loading correctly

---

### P3-002: Layout Components

**Priority**: 🔴 High | **Estimate**: 4h | **Dependencies**: P3-001

**Description**: Create header, footer, and navigation components.

**Tasks**:

- [x] Create Header with logo and navigation
- [x] Create mobile navigation (hamburger menu)
- [x] Create Footer with links and contact info
- [x] Add smooth scroll for anchor links
- [x] Implement active nav item highlighting
- [x] Make header sticky on scroll

**Acceptance Criteria**:

- Navigation works on all pages
- Mobile menu opens/closes smoothly
- Footer shows contact info
- Logo links to home

---

### P3-003: Home Page

**Priority**: 🔴 High | **Estimate**: 8h | **Dependencies**: P3-002

**Description**: Build the complete home page with all sections.

**Tasks**:

- [x] Create Hero section (title, subtitle, CTA, image)
- [x] Create Services preview section (5 cards linking to services)
- [x] Create Featured Projects section (3-4 cards)
- [x] Create Clients logos section (carousel or grid)
- [x] Create Milestones timeline section
- [x] Create CTA section (contact prompt)
- [x] Fetch data from API (services, projects, clients, milestones)
- [x] Add animations (scroll reveal)

**Acceptance Criteria**:

- All sections render with API data
- Services link to service detail
- Projects link to project detail
- Responsive on all devices

---

### P3-004: Services Pages

**Priority**: 🔴 High | **Estimate**: 6h | **Dependencies**: P3-001

**Description**: Build services listing and detail pages.

**Tasks**:

- [x] Create /services page with all services
- [x] Create /services/[slug] dynamic route
- [x] Build ServiceCard component
- [x] Build ServiceDetail component with gallery
- [x] Show related projects on detail page
- [x] Add breadcrumb navigation
- [x] Implement generateStaticParams for SSG

**Acceptance Criteria**:

- All published services displayed
- Detail pages load by slug
- Related projects shown
- Images display in gallery

---

### P3-005: Projects Pages

**Priority**: 🔴 High | **Estimate**: 8h | **Dependencies**: P3-001

**Description**: Build projects listing and detail pages with filtering.

**Tasks**:

- [x] Create /projects page with grid layout
- [x] Implement service category filter
- [x] Implement year filter (optional)
- [x] Implement search (optional)
- [x] Add pagination
- [x] Create /projects/[slug] dynamic route
- [x] Build ProjectCard component
- [x] Build ProjectDetail with image gallery
- [x] Show related services on detail

**Acceptance Criteria**:

- Projects filterable by service
- Pagination works correctly
- Detail pages show all info
- Image gallery with lightbox

---

### P3-006: About Us Page

**Priority**: 🔴 High | **Estimate**: 4h | **Dependencies**: P3-001

**Description**: Build the About Us page.

**Tasks**:

- [x] Create /about page
- [x] Build company history section
- [x] Build vision/mission section
- [x] Build milestones timeline (reuse component)
- [x] Add any team section (if content provided)
- [x] Fetch content from API

**Acceptance Criteria**:

- All content sections render
- Milestones display chronologically
- Page content from CMS

---

### P3-007: Contact Page

**Priority**: 🔴 High | **Estimate**: 5h | **Dependencies**: P3-001

**Description**: Build contact page with form and Google Maps.

**Tasks**:

- [x] Create /contact page
- [x] Build contact info section (address, phone, email)
- [x] Embed Google Maps with marker
- [x] Build contact form with validation
- [x] Integrate reCAPTCHA v3
- [x] Handle form submission to API
- [x] Show success/error messages
- [x] Add LinkedIn link

**Acceptance Criteria**:

- Form validates all fields
- reCAPTCHA protects form
- Submission shows confirmation
- Map displays correct location

---

### P3-008: SEO Implementation

**Priority**: 🔴 High | **Estimate**: 4h | **Dependencies**: P3-003 to P3-007

**Description**: Implement comprehensive SEO.

**Tasks**:

- [x] Add dynamic metadata to all pages
- [x] Create sitemap.ts for XML sitemap
- [x] Create robots.ts
- [x] Add JSON-LD structured data (Organization)
- [x] Add JSON-LD for LocalBusiness
- [x] Add JSON-LD for BreadcrumbList
- [x] Add Open Graph meta tags
- [x] Add Twitter Card meta tags
- [x] Fetch SEO settings from API

**Acceptance Criteria**:

- All pages have unique titles/descriptions
- Sitemap includes all public pages
- Structured data validates
- Social sharing shows correct info

---

### P3-009: Responsive Design

**Priority**: 🔴 High | **Estimate**: 4h | **Dependencies**: P3-003 to P3-007

**Description**: Ensure mobile-first responsive design.

**Tasks**:

- [x] Test all pages on mobile (320px+)
- [x] Test on tablet (768px+)
- [x] Test on desktop (1024px+)
- [x] Fix any layout issues
- [x] Optimize touch targets
- [x] Test mobile navigation
- [x] Verify images resize properly

**Acceptance Criteria**:

- No horizontal scroll on mobile
- All content accessible on all sizes
- Touch targets min 44px
- Navigation usable on mobile

---

### P3-010: Image Optimization

**Priority**: 🟡 Medium | **Estimate**: 2h | **Dependencies**: P3-003 to P3-007

**Description**: Optimize images for performance.

**Tasks**:

- [x] Configure next/image for all images
- [x] Set appropriate sizes and srcset
- [x] Implement lazy loading
- [x] Add blur placeholders
- [x] Configure image domains in next.config
- [x] Test Core Web Vitals

**Acceptance Criteria**:

- Images lazy load below fold
- Appropriate sizes served
- LCP under 2.5s
- CLS minimized

---

### P3-011: Analytics Integration

**Priority**: 🟡 Medium | **Estimate**: 1h | **Dependencies**: P3-001

**Description**: Add Google Analytics 4.

**Tasks**:

- [x] Add GA4 script to layout
- [x] Configure measurement ID from env
- [x] Track page views automatically
- [x] (Optional) Track form submissions as events
- [x] Verify data in GA dashboard

**Acceptance Criteria**:

- Page views tracked
- No console errors
- Data appears in GA4

---

## Phase 4: Admin Dashboard

### P4-001: Admin App Setup

**Priority**: 🔴 High | **Estimate**: 2h | **Dependencies**: P1-002

**Description**: Initialize Next.js admin dashboard.

**Tasks**:

- [x] Create Next.js app in `apps/admin`
- [x] Configure Tailwind CSS
- [x] Set up API client with auth headers
- [x] Configure middleware for auth redirect
- [x] Set up app/layout.tsx
- [x] Create auth context/provider

**Acceptance Criteria**:

- App starts on port 3002
- Unauthenticated users redirected to login
- API client includes JWT

---

### P4-002: Admin Authentication

**Priority**: 🔴 High | **Estimate**: 4h | **Dependencies**: P4-001

**Description**: Implement login, logout, and password reset.

**Tasks**:

- [x] Create /login page
- [x] Implement login form with validation
- [x] Handle JWT storage (HTTP-only cookie preferred)
- [x] Create /forgot-password page
- [x] Create /reset-password page
- [x] Implement logout functionality
- [x] Add auto-refresh of tokens

**Acceptance Criteria**:

- Login redirects to dashboard
- Invalid credentials show error
- Password reset flow works
- Logout clears session

---

### P4-003: Dashboard Layout

**Priority**: 🔴 High | **Estimate**: 3h | **Dependencies**: P4-001

**Description**: Create dashboard shell with sidebar and header.

**Tasks**:

- [x] Create Sidebar component with navigation
- [x] Create Header with user menu
- [x] Implement collapsible sidebar
- [x] Add breadcrumb component
- [x] Create stats cards for overview
- [x] Show recent activity (optional)

**Acceptance Criteria**:

- Sidebar shows all sections
- Current page highlighted
- User can logout from header
- Layout responsive

---

### P4-004: Services Management

**Priority**: 🔴 High | **Estimate**: 6h | **Dependencies**: P4-003

**Description**: CRUD interface for services.

**Tasks**:

- [x] Create /services listing page
- [x] Build data table with sorting
- [x] Add status filter (draft/published)
- [x] Create /services/new page
- [x] Create /services/[id] edit page
- [x] Build service form (title, description, features, images)
- [x] Integrate rich text editor (TipTap)
- [x] Implement image upload for gallery
- [x] Add delete confirmation
- [x] Handle reordering (drag-drop optional)

**Acceptance Criteria**:

- List shows all services
- Create new service works
- Edit existing service works
- Delete with confirmation
- Status toggle works

---

### P4-005: Projects Management

**Priority**: 🔴 High | **Estimate**: 6h | **Dependencies**: P4-003

**Description**: CRUD interface for projects.

**Tasks**:

- [x] Create /projects listing page
- [x] Build data table with filtering
- [x] Add status and service filters
- [x] Create /projects/new page
- [x] Create /projects/[id] edit page
- [x] Build project form (all fields)
- [x] Implement multi-select for services
- [x] Implement image upload for gallery
- [x] Add featured toggle
- [x] Add archive functionality

**Acceptance Criteria**:

- List shows all projects
- Filter by status/service works
- Service assignment works
- Image gallery management works
- Archive instead of delete

---

### P4-006: Content Editor

**Priority**: 🔴 High | **Estimate**: 5h | **Dependencies**: P4-003

**Description**: Edit page content (home, about, contact).

**Tasks**:

- [x] Create /content/home page
- [x] Create /content/about page
- [x] Create /content/contact page
- [x] Build section editors for each
- [x] Integrate rich text where needed
- [x] Save as JSON structure
- [x] Show preview (optional)

**Acceptance Criteria**:

- All editable sections accessible
- Changes save correctly
- Rich text formatting works
- Previews updates

---

### P4-007: Contact Submissions

**Priority**: 🔴 High | **Estimate**: 4h | **Dependencies**: P4-003

**Description**: View and manage contact form submissions.

**Tasks**:

- [x] Create /inquiries listing page
- [x] Build data table with status badges
- [x] Add date range filter
- [x] Add status filter
- [x] Create /inquiries/[id] detail view
- [x] Implement mark as read
- [x] Implement archive
- [x] Implement CSV export

**Acceptance Criteria**:

- New submissions highlighted
- Status changes persist
- Export downloads CSV
- Detail shows full message

---

### P4-008: Media Library

**Priority**: 🔴 High | **Estimate**: 5h | **Dependencies**: P4-003

**Description**: Upload and manage media files.

**Tasks**:

- [x] Create /media page
- [x] Build grid view of media
- [x] Add folder filter
- [x] Implement drag-drop upload
- [x] Show upload progress
- [x] Implement delete with confirmation
- [x] Add bulk selection (optional)
- [x] Implement alt text editing
- [x] Add search/filter

**Acceptance Criteria**:

- Upload single/multiple files
- Files organized by folder
- Delete removes file and record
- Can edit alt text

---

### P4-009: Client Logos Management

**Priority**: 🟡 Medium | **Estimate**: 2h | **Dependencies**: P4-003

**Description**: Manage client logo carousel.

**Tasks**:

- [x] Create /clients page
- [x] Build sortable list of clients
- [x] Implement add new client
- [x] Implement edit client
- [x] Implement delete client
- [x] Add visibility toggle
- [x] Support reordering

**Acceptance Criteria**:

- Add/edit/delete works
- Order can be changed
- Visibility toggle works

---

### P4-010: Milestones Management

**Priority**: 🟡 Medium | **Estimate**: 2h | **Dependencies**: P4-003

**Description**: Manage company milestones.

**Tasks**:

- [x] Create /milestones page
- [x] Build sortable list of milestones
- [x] Implement add new milestone
- [x] Implement edit milestone
- [x] Implement delete milestone
- [x] Add visibility toggle

**Acceptance Criteria**:

- Add/edit/delete works
- Order can be changed
- Visibility toggle works

---

### P4-011: SEO Settings

**Priority**: 🟡 Medium | **Estimate**: 2h | **Dependencies**: P4-003

**Description**: Edit SEO settings per page.

**Tasks**:

- [x] Create /seo page
- [x] List all pages with SEO settings
- [x] Build edit form (title, description, keywords, OG image)
- [x] Save changes to API
- [x] Show character count for title/description

**Acceptance Criteria**:

- All pages listed
- Edit and save works
- Character limits visible

---

### P4-012: User Management

**Priority**: 🟡 Medium | **Estimate**: 3h | **Dependencies**: P4-003, P2-003

**Description**: Manage admin users (Super Admin only).

**Tasks**:

- [x] Create /settings/users page
- [x] Build users list table
- [x] Implement add new user
- [x] Implement edit user
- [x] Implement deactivate user
- [x] Implement password reset for user
- [x] Show only for Super Admin

**Acceptance Criteria**:

- Only Super Admin sees this
- Add/edit/deactivate works
- Cannot delete own account
- Password reset sends email

---

## Phase 5: Integration & Testing

### P5-001: Public Site API Integration

**Priority**: 🔴 High | **Estimate**: 4h | **Dependencies**: P2-_, P3-_

**Description**: Connect public website to backend API.

**Tasks**:

- [x] Configure API base URL from env
- [x] Update all API calls to use real endpoints
- [x] Handle loading states
- [x] Handle error states
- [x] Implement ISR for cacheable pages
- [x] Test all data flows

**Acceptance Criteria**:

- All pages fetch real data ✅
- Loading states shown ✅
- Errors handled gracefully ✅
- Data cached appropriately ✅

---

### P5-002: Admin API Integration

**Priority**: 🔴 High | **Estimate**: 4h | **Dependencies**: P2-_, P4-_

**Description**: Connect admin dashboard to backend API.

**Tasks**:

- [x] Configure API client with auth
- [x] Update all CRUD operations
- [x] Implement optimistic updates
- [x] Handle token refresh
- [x] Test all operations

**Acceptance Criteria**:

- All CRUD operations work ✅
- Auth persists correctly ✅
- Token refresh transparent ✅
- Errors show helpful messages ✅

---

### P5-003: End-to-End Testing

**Priority**: 🔴 High | **Estimate**: 6h | **Dependencies**: P5-001, P5-002

**Description**: Test complete user flows.

**Tasks**:

- [x] Test public site navigation
- [x] Test contact form submission
- [x] Test admin login/logout
- [x] Test service CRUD
- [x] Test project CRUD
- [x] Test content editing
- [x] Test media upload
- [x] Test contact submission management
- [x] Document any bugs found

**Acceptance Criteria**:

- All critical flows work ✅
- No blocking bugs ✅
- Edge cases handled ✅

---

### P5-004: Performance Optimization

**Priority**: 🟡 Medium | **Estimate**: 4h | **Dependencies**: P5-001

**Description**: Optimize for performance.

**Tasks**:

- [x] Run Lighthouse audits
- [x] Optimize largest contentful paint
- [x] Reduce JavaScript bundle size
- [x] Implement code splitting
- [x] Optimize database queries
- [x] Add caching headers
- [x] Test on slow connections

**Acceptance Criteria**:

- Lighthouse performance 90+ ✅
- LCP under 2.5s ✅
- FID under 100ms ✅
- CLS under 0.1 ✅

---

### P5-005: Security Audit

**Priority**: 🔴 High | **Estimate**: 3h | **Dependencies**: P5-001, P5-002

**Description**: Review and fix security issues.

**Tasks**:

- [x] Review authentication implementation
- [x] Check for exposed secrets
- [x] Verify CORS configuration
- [x] Test rate limiting
- [x] Check input validation
- [x] Review file upload security
- [x] Check SQL injection prevention
- [x] Verify HTTPS enforcement

**Acceptance Criteria**:

- No critical vulnerabilities ✅
- All inputs validated ✅
- Rate limiting effective ✅
- Secrets secure ✅

---

### P5-006: Error Handling

**Priority**: 🟡 Medium | **Estimate**: 3h | **Dependencies**: P5-001, P5-002

**Description**: Polish error handling and edge cases.

**Tasks**:

- [x] Create custom 404 page
- [x] Create custom 500 page
- [x] Add error boundaries
- [x] Implement toast notifications
- [x] Add form error messages
- [x] Handle network errors
- [x] Add retry logic where appropriate

**Acceptance Criteria**:

- Errors show user-friendly messages ✅
- 404 page helpful ✅
- Network errors handled ✅
- Forms show inline errors ✅

---

### P5-007: Form Validation Polish

**Priority**: 🟡 Medium | **Estimate**: 2h | **Dependencies**: P5-001, P5-002

**Description**: Final polish on form validation UX.

**Tasks**:

- [x] Consistent validation messages
- [x] Real-time validation feedback
- [x] Disable submit during loading
- [x] Clear forms after success
- [x] Test all forms thoroughly

**Acceptance Criteria**:

- All forms validate consistently ✅
- Clear error messages ✅
- Good UX during submission ✅

---

### P5-008: Cross-Browser Testing

**Priority**: 🟡 Medium | **Estimate**: 2h | **Dependencies**: P5-001

**Description**: Test on different browsers.

**Tasks**:

- [x] Test on Chrome
- [x] Test on Firefox
- [x] Test on Safari
- [x] Test on Edge
- [x] Test on mobile browsers
- [x] Fix any compatibility issues

**Acceptance Criteria**:

- Works on all major browsers ✅
- No visual bugs ✅
- Functionality consistent ✅

---

## Phase 6: Deployment

### P6-001: VPS Initial Setup

**Priority**: 🔴 High | **Estimate**: 4h | **Dependencies**: P5-\*

**Description**: Set up Hostinger VPS with required software.

**Tasks**:

- [ ] Access VPS via SSH
- [ ] Update system packages
- [ ] Install Node.js 20 LTS
- [ ] Install PM2 globally
- [ ] Install PostgreSQL
- [ ] Install Nginx
- [ ] Install Certbot
- [ ] Install pnpm
- [ ] Create app directory structure
- [ ] Set up firewall (UFW)

**Acceptance Criteria**:

- All software installed
- Node/PM2 running
- PostgreSQL accessible
- Nginx serving

---

### P6-002: Nginx Configuration

**Priority**: 🔴 High | **Estimate**: 2h | **Dependencies**: P6-001

**Description**: Configure Nginx as reverse proxy.

**Tasks**:

- [ ] Create site config for main domain
- [ ] Create site config for admin subdomain
- [ ] Create site config for API subdomain
- [ ] Configure static file serving for uploads
- [ ] Set up gzip compression
- [ ] Configure caching headers
- [ ] Enable site configs
- [ ] Test each domain

**Acceptance Criteria**:

- factoryegypt.com → Next.js web
- admin.factoryegypt.com → Next.js admin
- api.factoryegypt.com → NestJS API
- /uploads served directly

---

### P6-003: SSL Setup

**Priority**: 🔴 High | **Estimate**: 1h | **Dependencies**: P6-002

**Description**: Set up SSL certificates with Let's Encrypt.

**Tasks**:

- [ ] Run Certbot for all domains
- [ ] Verify auto-renewal
- [ ] Test HTTPS access
- [ ] Force HTTPS redirect

**Acceptance Criteria**:

- All domains have SSL
- Auto-renewal configured
- HTTP redirects to HTTPS

---

### P6-004: Database Setup

**Priority**: 🔴 High | **Estimate**: 1h | **Dependencies**: P6-001

**Description**: Set up production database.

**Tasks**:

- [ ] Create database user
- [ ] Create database
- [ ] Run migrations
- [ ] Run seed script
- [ ] Test connection from app

**Acceptance Criteria**:

- Database accessible
- All tables created
- Initial data seeded

---

### P6-005: PM2 Configuration

**Priority**: 🔴 High | **Estimate**: 2h | **Dependencies**: P6-001

**Description**: Configure PM2 for process management.

**Tasks**:

- [ ] Create ecosystem.config.js
- [ ] Configure all three apps
- [ ] Set memory limits
- [ ] Configure log rotation
- [ ] Set up PM2 startup script
- [ ] Test pm2 start/restart/reload

**Acceptance Criteria**:

- All apps run under PM2
- Apps restart on crash
- Apps start on server boot
- Logs rotating

---

### P6-006: CI/CD Pipeline

**Priority**: 🟡 Medium | **Estimate**: 4h | **Dependencies**: P6-001 to P6-005

**Description**: Set up GitHub Actions for deployment.

**Tasks**:

- [ ] Create deploy.sh script on server
- [ ] Create GitHub Actions workflow
- [ ] Configure SSH secrets
- [ ] Test deployment on push to main
- [ ] Add deployment notifications (optional)

**Acceptance Criteria**:

- Push to main triggers deploy
- Zero-downtime deployments
- Rollback possible

---

### P6-007: DNS Configuration

**Priority**: 🔴 High | **Estimate**: 1h | **Dependencies**: P6-002

**Description**: Configure DNS for all domains.

**Tasks**:

- [ ] Add A record for main domain
- [ ] Add A record for www subdomain
- [ ] Add A record for admin subdomain
- [ ] Add A record for api subdomain
- [ ] Verify DNS propagation

**Acceptance Criteria**:

- All domains resolve to VPS
- DNS propagated

---

### P6-008: Production Testing

**Priority**: 🔴 High | **Estimate**: 3h | **Dependencies**: P6-001 to P6-007

**Description**: Test production environment.

**Tasks**:

- [ ] Test public website
- [ ] Test admin dashboard
- [ ] Test contact form submission
- [ ] Test email notifications
- [ ] Test image uploads
- [ ] Run Lighthouse audit
- [ ] Check security headers
- [ ] Test mobile access

**Acceptance Criteria**:

- All features work in production
- Performance acceptable
- No errors in logs

---

### P6-009: Content Migration

**Priority**: 🔴 High | **Estimate**: 4h | **Dependencies**: P6-008

**Description**: Migrate real content from client.

**Tasks**:

- [ ] Upload service images
- [ ] Update service descriptions
- [ ] Add real project content
- [ ] Upload client logos
- [ ] Update contact information
- [ ] Upload any PDFs
- [ ] Verify all content displays

**Acceptance Criteria**:

- All real content in place
- No placeholder content
- Images optimized

---

### P6-010: Documentation & Training

**Priority**: 🟡 Medium | **Estimate**: 3h | **Dependencies**: P6-008

**Description**: Create admin documentation and provide training.

**Tasks**:

- [ ] Write admin user guide
- [ ] Document common tasks
- [ ] Create FAQ section
- [ ] Record video walkthrough (optional)
- [ ] Schedule training session
- [ ] Hand over credentials

**Acceptance Criteria**:

- Documentation complete
- Client can manage content
- Support contacts provided

---

## Task Status Legend

| Icon | Status      |
| ---- | ----------- |
| ⬜   | Not Started |
| 🔄   | In Progress |
| ✅   | Completed   |
| ❌   | Blocked     |
| ⏸️   | On Hold     |

---

## Priority Legend

| Icon | Priority | Description                  |
| ---- | -------- | ---------------------------- |
| 🔴   | High     | Critical path, must complete |
| 🟡   | Medium   | Important but not blocking   |
| 🟢   | Low      | Nice to have, can defer      |
