# Task Breakdown: Factory Egypt Corporate Website

**Feature ID**: 1-factory-egypt-landing  
**Created**: January 8, 2026  
**Total Estimated Hours**: ~160 hours (4-5 weeks)

---

## Task Overview

| Phase | Tasks | Hours | Status |
|-------|-------|-------|--------|
| Phase 1: Foundation | 7 | 17h | ⬜ Not Started |
| Phase 2: Backend API | 11 | 40h | ⬜ Not Started |
| Phase 3: Public Website | 11 | 48h | ⬜ Not Started |
| Phase 4: Admin Dashboard | 12 | 44h | ⬜ Not Started |
| Phase 5: Integration | 8 | 28h | ⬜ Not Started |
| Phase 6: Deployment | 10 | 25h | ⬜ Not Started |
| **Total** | **59** | **~160h** | |

---

## Phase 1: Foundation

### P1-001: Initialize Turborepo Monorepo
**Priority**: 🔴 High | **Estimate**: 2h | **Dependencies**: None

**Description**: Set up the monorepo structure with Turborepo and PNPM workspaces.

**Tasks**:
- [ ] Create root `package.json` with workspaces configuration
- [ ] Initialize Turborepo with `turbo.json`
- [ ] Create `pnpm-workspace.yaml`
- [ ] Set up apps directory structure (`web`, `admin`, `api`)
- [ ] Set up packages directory (`ui`, `types`, `utils`, `config`, `database`)
- [ ] Configure root scripts (dev, build, lint, test)
- [ ] Add `.gitignore` with Node.js and IDE patterns

**Acceptance Criteria**:
- `pnpm install` runs without errors
- `pnpm dev` starts placeholder apps
- Turborepo caching works

---

### P1-002: Create Shared Packages
**Priority**: 🔴 High | **Estimate**: 3h | **Dependencies**: P1-001

**Description**: Set up shared packages for types, utilities, UI components, and configurations.

**Tasks**:
- [ ] Create `packages/types` with entity interfaces
- [ ] Create `packages/utils` with common utilities
- [ ] Create `packages/ui` with base UI components and Tailwind setup
- [ ] Create `packages/config` with shared ESLint, TypeScript, Tailwind configs
- [ ] Export packages properly with `package.json` exports field
- [ ] Test package imports work across apps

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
- [ ] Create `packages/database` with Prisma setup
- [ ] Define User model with roles
- [ ] Define Service model with all fields
- [ ] Define Project model with Service relation
- [ ] Define ContactSubmission model
- [ ] Define Media model
- [ ] Define PageContent model
- [ ] Define Milestone model
- [ ] Define Client model
- [ ] Define SeoSettings model
- [ ] Create initial migration
- [ ] Test migration on local PostgreSQL

**Acceptance Criteria**:
- `pnpm db:migrate` creates all tables
- `pnpm db:generate` generates Prisma client
- All relationships work correctly

---

### P1-004: Configure Code Quality Tools
**Priority**: 🟡 Medium | **Estimate**: 2h | **Dependencies**: P1-002

**Description**: Set up ESLint, Prettier, and TypeScript configurations.

**Tasks**:
- [ ] Create shared ESLint config for TypeScript + React
- [ ] Create shared Prettier config
- [ ] Create base `tsconfig.json` for packages
- [ ] Create Next.js specific `tsconfig.json` for apps
- [ ] Create NestJS specific `tsconfig.json` for API
- [ ] Add pre-commit hook with Husky + lint-staged
- [ ] Test lint and format commands

**Acceptance Criteria**:
- `pnpm lint` checks all packages
- `pnpm format` formats code consistently
- Pre-commit hook prevents bad commits

---

### P1-005: Set Up Docker Development
**Priority**: 🟡 Medium | **Estimate**: 2h | **Dependencies**: P1-003

**Description**: Create Docker Compose for local development.

**Tasks**:
- [ ] Create `docker-compose.yml` for PostgreSQL
- [ ] Add Adminer/pgAdmin for database UI (optional)
- [ ] Create `.dockerignore`
- [ ] Document Docker setup in README
- [ ] Test database connection from apps

**Acceptance Criteria**:
- `docker-compose up -d` starts PostgreSQL
- Apps connect to containerized database
- Data persists between restarts

---

### P1-006: Environment Configuration
**Priority**: 🔴 High | **Estimate**: 1h | **Dependencies**: P1-001

**Description**: Set up environment variable management.

**Tasks**:
- [ ] Create root `.env.example`
- [ ] Create app-specific `.env.example` files
- [ ] Set up environment validation (zod or similar)
- [ ] Document all required variables
- [ ] Add `.env*` to `.gitignore`

**Acceptance Criteria**:
- Clear documentation of all env vars
- Apps fail fast on missing required vars
- No secrets in repository

---

### P1-007: Database Seeding
**Priority**: 🔴 High | **Estimate**: 3h | **Dependencies**: P1-003

**Description**: Create database seeding script with initial data.

**Tasks**:
- [ ] Create seed script in `packages/database`
- [ ] Seed Super Admin user (admin@admin.com)
- [ ] Seed 5 initial Services with descriptions
- [ ] Seed 5 Milestones (2016-2024)
- [ ] Seed 7 Client logos
- [ ] Seed default PageContent for home, about, contact
- [ ] Seed default SeoSettings
- [ ] Add idempotent seeding (upsert)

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
- [ ] Create NestJS app in `apps/api`
- [ ] Configure Prisma integration
- [ ] Set up ConfigModule for environment
- [ ] Create common module (decorators, guards, interceptors, filters)
- [ ] Set up global validation pipe
- [ ] Configure CORS for web and admin origins
- [ ] Add Swagger/OpenAPI documentation

**Acceptance Criteria**:
- API starts on port 3001
- Swagger docs available at /api
- Prisma client accessible in services

---

### P2-002: Authentication Module
**Priority**: 🔴 High | **Estimate**: 6h | **Dependencies**: P2-001

**Description**: Implement JWT authentication with refresh tokens.

**Tasks**:
- [ ] Create auth module with controller and service
- [ ] Implement local strategy (email/password)
- [ ] Implement JWT strategy
- [ ] Create login endpoint with token generation
- [ ] Create logout endpoint (blacklist token or cookie clear)
- [ ] Create refresh token endpoint
- [ ] Implement forgot password (generate reset token)
- [ ] Implement reset password (validate token, update password)
- [ ] Add password hashing with bcrypt
- [ ] Create JwtAuthGuard for protected routes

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
- [ ] Create users module
- [ ] Implement list users (Super Admin only)
- [ ] Implement create user (Super Admin only)
- [ ] Implement update user
- [ ] Implement delete user (Super Admin only)
- [ ] Implement get current user profile
- [ ] Implement update own profile
- [ ] Create RolesGuard for authorization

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
- [ ] Create services module
- [ ] Implement public list (published only, ordered)
- [ ] Implement public get by slug (with related projects)
- [ ] Implement admin list (all statuses)
- [ ] Implement create service (auto-generate slug)
- [ ] Implement update service
- [ ] Implement delete service (check for projects first)
- [ ] Add validation for all inputs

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
- [ ] Create projects module
- [ ] Implement public list (published, with pagination)
- [ ] Implement public filtering (by service, year)
- [ ] Implement public get by slug (with services)
- [ ] Implement admin list (all statuses)
- [ ] Implement create project (with service assignment)
- [ ] Implement update project
- [ ] Implement delete/archive project
- [ ] Implement featured project toggle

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
- [ ] Create content module
- [ ] Implement get page content (public, by page name)
- [ ] Implement update page content (admin)
- [ ] Implement milestones CRUD (admin)
- [ ] Implement public milestones list (visible only)
- [ ] Implement clients CRUD (admin)
- [ ] Implement public clients list (visible only)
- [ ] Support JSON content structure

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
- [ ] Create contact module
- [ ] Implement public submit (with reCAPTCHA validation)
- [ ] Send email notification to admin
- [ ] Implement admin list (with filtering, pagination)
- [ ] Implement admin get single submission
- [ ] Implement status update (new → read → archived)
- [ ] Implement CSV export
- [ ] Store IP address for spam tracking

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
- [ ] Create media module
- [ ] Configure Multer for file uploads
- [ ] Implement image upload with Sharp optimization
- [ ] Generate thumbnails automatically
- [ ] Convert to WebP when possible
- [ ] Implement list media (with folder filtering)
- [ ] Implement delete media (remove file + record)
- [ ] Implement update alt text
- [ ] Add file type and size validation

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
- [ ] Create SEO module
- [ ] Implement get all SEO settings
- [ ] Implement get by page
- [ ] Implement update page SEO
- [ ] Support keywords array

**Acceptance Criteria**:
- Each page has editable SEO settings
- Keywords stored as array
- OG image URL stored

---

### P2-010: API Validation & Error Handling
**Priority**: 🔴 High | **Estimate**: 3h | **Dependencies**: P2-001 to P2-009

**Description**: Implement comprehensive validation and error handling.

**Tasks**:
- [ ] Create DTOs with class-validator for all inputs
- [ ] Implement global exception filter
- [ ] Create custom exceptions (NotFound, Forbidden, etc.)
- [ ] Add request logging
- [ ] Implement response transformation interceptor
- [ ] Document error response format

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
- [ ] Implement rate limiting (ThrottlerModule)
- [ ] Configure limits per endpoint type
- [ ] Add Helmet for security headers
- [ ] Configure CSRF protection for mutations
- [ ] Add request sanitization
- [ ] Implement brute force protection on login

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
- [ ] Create Next.js app in `apps/web`
- [ ] Configure Tailwind CSS
- [ ] Set up API client for backend calls
- [ ] Configure next.config.js (images, env)
- [ ] Create app/layout.tsx with metadata
- [ ] Set up fonts (brand-appropriate)
- [ ] Create loading.tsx and error.tsx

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
- [ ] Create Header with logo and navigation
- [ ] Create mobile navigation (hamburger menu)
- [ ] Create Footer with links and contact info
- [ ] Add smooth scroll for anchor links
- [ ] Implement active nav item highlighting
- [ ] Make header sticky on scroll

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
- [ ] Create Hero section (title, subtitle, CTA, image)
- [ ] Create Services preview section (5 cards linking to services)
- [ ] Create Featured Projects section (3-4 cards)
- [ ] Create Clients logos section (carousel or grid)
- [ ] Create Milestones timeline section
- [ ] Create CTA section (contact prompt)
- [ ] Fetch data from API (services, projects, clients, milestones)
- [ ] Add animations (scroll reveal)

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
- [ ] Create /services page with all services
- [ ] Create /services/[slug] dynamic route
- [ ] Build ServiceCard component
- [ ] Build ServiceDetail component with gallery
- [ ] Show related projects on detail page
- [ ] Add breadcrumb navigation
- [ ] Implement generateStaticParams for SSG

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
- [ ] Create /projects page with grid layout
- [ ] Implement service category filter
- [ ] Implement year filter (optional)
- [ ] Implement search (optional)
- [ ] Add pagination
- [ ] Create /projects/[slug] dynamic route
- [ ] Build ProjectCard component
- [ ] Build ProjectDetail with image gallery
- [ ] Show related services on detail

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
- [ ] Create /about page
- [ ] Build company history section
- [ ] Build vision/mission section
- [ ] Build milestones timeline (reuse component)
- [ ] Add any team section (if content provided)
- [ ] Fetch content from API

**Acceptance Criteria**:
- All content sections render
- Milestones display chronologically
- Page content from CMS

---

### P3-007: Contact Page
**Priority**: 🔴 High | **Estimate**: 5h | **Dependencies**: P3-001

**Description**: Build contact page with form and Google Maps.

**Tasks**:
- [ ] Create /contact page
- [ ] Build contact info section (address, phone, email)
- [ ] Embed Google Maps with marker
- [ ] Build contact form with validation
- [ ] Integrate reCAPTCHA v3
- [ ] Handle form submission to API
- [ ] Show success/error messages
- [ ] Add LinkedIn link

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
- [ ] Add dynamic metadata to all pages
- [ ] Create sitemap.ts for XML sitemap
- [ ] Create robots.ts
- [ ] Add JSON-LD structured data (Organization)
- [ ] Add JSON-LD for LocalBusiness
- [ ] Add JSON-LD for BreadcrumbList
- [ ] Add Open Graph meta tags
- [ ] Add Twitter Card meta tags
- [ ] Fetch SEO settings from API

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
- [ ] Test all pages on mobile (320px+)
- [ ] Test on tablet (768px+)
- [ ] Test on desktop (1024px+)
- [ ] Fix any layout issues
- [ ] Optimize touch targets
- [ ] Test mobile navigation
- [ ] Verify images resize properly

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
- [ ] Configure next/image for all images
- [ ] Set appropriate sizes and srcset
- [ ] Implement lazy loading
- [ ] Add blur placeholders
- [ ] Configure image domains in next.config
- [ ] Test Core Web Vitals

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
- [ ] Add GA4 script to layout
- [ ] Configure measurement ID from env
- [ ] Track page views automatically
- [ ] (Optional) Track form submissions as events
- [ ] Verify data in GA dashboard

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
- [ ] Create Next.js app in `apps/admin`
- [ ] Configure Tailwind CSS
- [ ] Set up API client with auth headers
- [ ] Configure middleware for auth redirect
- [ ] Set up app/layout.tsx
- [ ] Create auth context/provider

**Acceptance Criteria**:
- App starts on port 3002
- Unauthenticated users redirected to login
- API client includes JWT

---

### P4-002: Admin Authentication
**Priority**: 🔴 High | **Estimate**: 4h | **Dependencies**: P4-001

**Description**: Implement login, logout, and password reset.

**Tasks**:
- [ ] Create /login page
- [ ] Implement login form with validation
- [ ] Handle JWT storage (HTTP-only cookie preferred)
- [ ] Create /forgot-password page
- [ ] Create /reset-password page
- [ ] Implement logout functionality
- [ ] Add auto-refresh of tokens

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
- [ ] Create Sidebar component with navigation
- [ ] Create Header with user menu
- [ ] Implement collapsible sidebar
- [ ] Add breadcrumb component
- [ ] Create stats cards for overview
- [ ] Show recent activity (optional)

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
- [ ] Create /services listing page
- [ ] Build data table with sorting
- [ ] Add status filter (draft/published)
- [ ] Create /services/new page
- [ ] Create /services/[id] edit page
- [ ] Build service form (title, description, features, images)
- [ ] Integrate rich text editor (TipTap)
- [ ] Implement image upload for gallery
- [ ] Add delete confirmation
- [ ] Handle reordering (drag-drop optional)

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
- [ ] Create /projects listing page
- [ ] Build data table with filtering
- [ ] Add status and service filters
- [ ] Create /projects/new page
- [ ] Create /projects/[id] edit page
- [ ] Build project form (all fields)
- [ ] Implement multi-select for services
- [ ] Implement image upload for gallery
- [ ] Add featured toggle
- [ ] Add archive functionality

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
- [ ] Create /content/home page
- [ ] Create /content/about page
- [ ] Create /content/contact page
- [ ] Build section editors for each
- [ ] Integrate rich text where needed
- [ ] Save as JSON structure
- [ ] Show preview (optional)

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
- [ ] Create /inquiries listing page
- [ ] Build data table with status badges
- [ ] Add date range filter
- [ ] Add status filter
- [ ] Create /inquiries/[id] detail view
- [ ] Implement mark as read
- [ ] Implement archive
- [ ] Implement CSV export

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
- [ ] Create /media page
- [ ] Build grid view of media
- [ ] Add folder filter
- [ ] Implement drag-drop upload
- [ ] Show upload progress
- [ ] Implement delete with confirmation
- [ ] Add bulk selection (optional)
- [ ] Implement alt text editing
- [ ] Add search/filter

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
- [ ] Create /clients page
- [ ] Build sortable list of clients
- [ ] Implement add new client
- [ ] Implement edit client
- [ ] Implement delete client
- [ ] Add visibility toggle
- [ ] Support reordering

**Acceptance Criteria**:
- Add/edit/delete works
- Order can be changed
- Visibility toggle works

---

### P4-010: Milestones Management
**Priority**: 🟡 Medium | **Estimate**: 2h | **Dependencies**: P4-003

**Description**: Manage company milestones.

**Tasks**:
- [ ] Create /milestones page
- [ ] Build sortable list of milestones
- [ ] Implement add new milestone
- [ ] Implement edit milestone
- [ ] Implement delete milestone
- [ ] Add visibility toggle

**Acceptance Criteria**:
- Add/edit/delete works
- Order can be changed
- Visibility toggle works

---

### P4-011: SEO Settings
**Priority**: 🟡 Medium | **Estimate**: 2h | **Dependencies**: P4-003

**Description**: Edit SEO settings per page.

**Tasks**:
- [ ] Create /seo page
- [ ] List all pages with SEO settings
- [ ] Build edit form (title, description, keywords, OG image)
- [ ] Save changes to API
- [ ] Show character count for title/description

**Acceptance Criteria**:
- All pages listed
- Edit and save works
- Character limits visible

---

### P4-012: User Management
**Priority**: 🟡 Medium | **Estimate**: 3h | **Dependencies**: P4-003, P2-003

**Description**: Manage admin users (Super Admin only).

**Tasks**:
- [ ] Create /settings/users page
- [ ] Build users list table
- [ ] Implement add new user
- [ ] Implement edit user
- [ ] Implement deactivate user
- [ ] Implement password reset for user
- [ ] Show only for Super Admin

**Acceptance Criteria**:
- Only Super Admin sees this
- Add/edit/deactivate works
- Cannot delete own account
- Password reset sends email

---

## Phase 5: Integration & Testing

### P5-001: Public Site API Integration
**Priority**: 🔴 High | **Estimate**: 4h | **Dependencies**: P2-*, P3-*

**Description**: Connect public website to backend API.

**Tasks**:
- [ ] Configure API base URL from env
- [ ] Update all API calls to use real endpoints
- [ ] Handle loading states
- [ ] Handle error states
- [ ] Implement ISR for cacheable pages
- [ ] Test all data flows

**Acceptance Criteria**:
- All pages fetch real data
- Loading states shown
- Errors handled gracefully
- Data cached appropriately

---

### P5-002: Admin API Integration
**Priority**: 🔴 High | **Estimate**: 4h | **Dependencies**: P2-*, P4-*

**Description**: Connect admin dashboard to backend API.

**Tasks**:
- [ ] Configure API client with auth
- [ ] Update all CRUD operations
- [ ] Implement optimistic updates
- [ ] Handle token refresh
- [ ] Test all operations

**Acceptance Criteria**:
- All CRUD operations work
- Auth persists correctly
- Token refresh transparent
- Errors show helpful messages

---

### P5-003: End-to-End Testing
**Priority**: 🔴 High | **Estimate**: 6h | **Dependencies**: P5-001, P5-002

**Description**: Test complete user flows.

**Tasks**:
- [ ] Test public site navigation
- [ ] Test contact form submission
- [ ] Test admin login/logout
- [ ] Test service CRUD
- [ ] Test project CRUD
- [ ] Test content editing
- [ ] Test media upload
- [ ] Test contact submission management
- [ ] Document any bugs found

**Acceptance Criteria**:
- All critical flows work
- No blocking bugs
- Edge cases handled

---

### P5-004: Performance Optimization
**Priority**: 🟡 Medium | **Estimate**: 4h | **Dependencies**: P5-001

**Description**: Optimize for performance.

**Tasks**:
- [ ] Run Lighthouse audits
- [ ] Optimize largest contentful paint
- [ ] Reduce JavaScript bundle size
- [ ] Implement code splitting
- [ ] Optimize database queries
- [ ] Add caching headers
- [ ] Test on slow connections

**Acceptance Criteria**:
- Lighthouse performance 90+
- LCP under 2.5s
- FID under 100ms
- CLS under 0.1

---

### P5-005: Security Audit
**Priority**: 🔴 High | **Estimate**: 3h | **Dependencies**: P5-001, P5-002

**Description**: Review and fix security issues.

**Tasks**:
- [ ] Review authentication implementation
- [ ] Check for exposed secrets
- [ ] Verify CORS configuration
- [ ] Test rate limiting
- [ ] Check input validation
- [ ] Review file upload security
- [ ] Check SQL injection prevention
- [ ] Verify HTTPS enforcement

**Acceptance Criteria**:
- No critical vulnerabilities
- All inputs validated
- Rate limiting effective
- Secrets secure

---

### P5-006: Error Handling
**Priority**: 🟡 Medium | **Estimate**: 3h | **Dependencies**: P5-001, P5-002

**Description**: Polish error handling and edge cases.

**Tasks**:
- [ ] Create custom 404 page
- [ ] Create custom 500 page
- [ ] Add error boundaries
- [ ] Implement toast notifications
- [ ] Add form error messages
- [ ] Handle network errors
- [ ] Add retry logic where appropriate

**Acceptance Criteria**:
- Errors show user-friendly messages
- 404 page helpful
- Network errors handled
- Forms show inline errors

---

### P5-007: Form Validation Polish
**Priority**: 🟡 Medium | **Estimate**: 2h | **Dependencies**: P5-001, P5-002

**Description**: Final polish on form validation UX.

**Tasks**:
- [ ] Consistent validation messages
- [ ] Real-time validation feedback
- [ ] Disable submit during loading
- [ ] Clear forms after success
- [ ] Test all forms thoroughly

**Acceptance Criteria**:
- All forms validate consistently
- Clear error messages
- Good UX during submission

---

### P5-008: Cross-Browser Testing
**Priority**: 🟡 Medium | **Estimate**: 2h | **Dependencies**: P5-001

**Description**: Test on different browsers.

**Tasks**:
- [ ] Test on Chrome
- [ ] Test on Firefox
- [ ] Test on Safari
- [ ] Test on Edge
- [ ] Test on mobile browsers
- [ ] Fix any compatibility issues

**Acceptance Criteria**:
- Works on all major browsers
- No visual bugs
- Functionality consistent

---

## Phase 6: Deployment

### P6-001: VPS Initial Setup
**Priority**: 🔴 High | **Estimate**: 4h | **Dependencies**: P5-*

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

| Icon | Status |
|------|--------|
| ⬜ | Not Started |
| 🔄 | In Progress |
| ✅ | Completed |
| ❌ | Blocked |
| ⏸️ | On Hold |

---

## Priority Legend

| Icon | Priority | Description |
|------|----------|-------------|
| 🔴 | High | Critical path, must complete |
| 🟡 | Medium | Important but not blocking |
| 🟢 | Low | Nice to have, can defer |
