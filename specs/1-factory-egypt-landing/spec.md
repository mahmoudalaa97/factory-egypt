# Feature Specification: Factory Egypt Corporate Website with CMS

**Feature ID**: 1-factory-egypt-landing  
**Created**: January 8, 2026  
**Status**: Draft  
**Priority**: High  
**Approach**: MVP First - Launch quickly with core features, enhancements later

---

## Overview

### Problem Statement

Factory Egypt, an established electromechanical services company since 2016, needs a professional corporate website to showcase their services, projects, and company information. The website must be manageable by non-technical staff through an admin dashboard, allowing content updates without developer intervention.

### Feature Summary

A multi-page corporate website for Factory Egypt featuring a public-facing landing site with Home, Services, Projects, About Us, and Contact pages. The site includes a secure admin dashboard for content management, enabling staff to update text, images, projects, and service information. The system prioritizes SEO optimization for regional visibility in the Egyptian industrial sector.

### Target Users

| User Type   | Description                                                                     | Primary Goals                                                 |
| ----------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| Visitors    | Potential clients, partners, and consultants seeking electromechanical services | Learn about services, view past projects, contact the company |
| Admin Staff | Factory Egypt employees managing website content                                | Update content, add projects, manage inquiries                |
| Super Admin | IT administrator or business owner                                              | Manage users, configure settings, oversee all content         |

---

## Design Direction

### Visual Style: Brand-Aligned Corporate

The website design will follow Factory Egypt's existing brand guidelines to ensure consistency with other company materials.

**Brand Elements to Extract:**

- Primary and secondary colors from company logo/materials
- Typography preferences from existing documents
- Logo variations (full, icon, light/dark backgrounds)

**Design Principles:**

- Professional industrial aesthetic appropriate for B2B clients
- Clean layouts emphasizing services and project imagery
- Trust-building elements (client logos, certifications, milestones)
- Mobile-responsive design prioritizing easy navigation

**Reference:** Company branding from existing PDF profile and any additional brand assets provided

---

## User Scenarios & Acceptance Criteria

### Scenario 1: Visitor Explores Company Services

**As a** potential industrial client  
**I want to** browse Factory Egypt's service offerings  
**So that** I can determine if they meet my project requirements

**Acceptance Criteria:**

- [ ] Visitor can navigate to Services page from main menu
- [ ] Services are organized by category (Fire Fighting, Pipelines, Fabrication, Engineering, Batteries)
- [ ] Each service displays description, capabilities, and relevant imagery
- [ ] Visitor can view detailed information for each service category
- [ ] Related projects are suggested within service pages

### Scenario 2: Visitor Views Company Projects

**As a** potential client evaluating Factory Egypt's capabilities  
**I want to** see examples of completed projects  
**So that** I can assess their experience and quality of work

**Acceptance Criteria:**

- [ ] Projects page displays portfolio in grid/gallery format
- [ ] Projects can be filtered by service category
- [ ] Each project shows client name (if permitted), description, scope, and images
- [ ] Projects display completion year and service types involved
- [ ] Visitor can view full project details on dedicated project page

### Scenario 3: Visitor Submits Contact Inquiry

**As a** prospective client  
**I want to** send an inquiry to Factory Egypt  
**So that** I can discuss my project requirements

**Acceptance Criteria:**

- [ ] Contact page displays company address, phone, and email
- [ ] Interactive contact form captures name, email, phone, company, and message
- [ ] Form validates required fields before submission
- [ ] Visitor receives confirmation after successful submission
- [ ] Admin receives notification of new inquiry

### Scenario 4: Admin Updates Service Content

**As an** admin staff member  
**I want to** update service descriptions and images  
**So that** the website reflects current capabilities

**Acceptance Criteria:**

- [ ] Admin can log in to secure dashboard
- [ ] Admin can edit service titles, descriptions, and bullet points
- [ ] Admin can upload, replace, or remove service images
- [ ] Changes are saved as drafts before publishing
- [ ] Published changes appear on public site immediately

### Scenario 5: Admin Manages Projects Portfolio

**As an** admin staff member  
**I want to** add new completed projects  
**So that** the portfolio stays current

**Acceptance Criteria:**

- [ ] Admin can create new project entries
- [ ] Admin can upload multiple images per project
- [ ] Admin can assign projects to service categories
- [ ] Admin can set project visibility (draft/published)
- [ ] Admin can edit or archive existing projects

### Scenario 6: Admin Reviews Contact Submissions

**As an** admin staff member  
**I want to** view and manage contact form submissions  
**So that** inquiries are handled promptly

**Acceptance Criteria:**

- [ ] Admin can view list of all contact submissions
- [ ] Submissions display sender info, message, and timestamp
- [ ] Admin can mark submissions as read/unread
- [ ] Admin can export submissions for offline review
- [ ] Submissions are sorted by date with newest first

---

## Functional Requirements

### FR-1: Public Website Pages

#### FR-1.1: Home Page

- Display company name "Factory Egypt" with tagline "Supplies & Industrial Services"
- Hero section with company value proposition
- Summary of key services (5 categories)
- Featured/recent projects showcase (3-4 items)
- Client logos section (Pepsi, Henkel, Coca Cola, Suez Canal Authority, Lesaffre, Metro, Mitsubishi)
- Company milestones timeline (2016-2024)
- Call-to-action directing to contact page
- Quick contact information in footer

#### FR-1.2: Services Page

- Overview of all five service categories:
  1. **Fire Fighting & Alarm Systems**: Sprinklers (wet/dry/deluge), chemical agents (CO2/FM200), foam systems, manual suppression, pump rooms, alarm systems
  2. **Pipe Lines**: Compressed air, ammonia, steam, chilled water networks in carbon/stainless steel
  3. **Fabrication & Maintenance**: Equipment fabrication, lab tools, safety guards, platforms, fire pump refurbishment, valve maintenance
  4. **Engineering Solutions**: Production line relocation, electrical panel design, utility maintenance, automation upgrades
  5. **Vehicle Batteries**: German Batteries category overview with general specifications, downloadable PDF for detailed specs
- Each service category expandable to show detailed capabilities
- Gallery of relevant work images per category
- Link to related projects for each service

#### FR-1.3: Projects Page

- Grid display of completed projects with thumbnail images
- Filter functionality by service category
- Search capability by project name or client
- Pagination for large project collections
- Individual project detail pages showing:
  - Project title and client (when permitted)
  - Service categories involved
  - Project scope and description
  - Image gallery
  - Completion year

#### FR-1.4: About Us Page

- Company history since 2016 establishment
- Vision statement: Collaboration with clients and consultants for reliable, efficient, cost-effective solutions
- Mission and values
- Milestone timeline with key achievements:
  - 2016: Relocation projects expansion
  - 2018: Pipeline erection services
  - 2020: Fire fighting systems and battery agency
  - 2022: Hospital fire fighting projects
  - 2024: Integrated mega projects
- Team section (optional, admin-manageable)
- Certifications and partnerships (if applicable)

#### FR-1.5: Contact Us Page

- Full contact information:
  - Address: Street.9 BLD 90 APRT 1 - First Floor, El Mokattam, Cairo, Egypt, 11571
  - Phone: +20 11 42287774
  - Email: info@factoryegypt.com
  - LinkedIn: linkedin.com/company/factoryegypt
- **Google Maps embed** showing company location (El Mokattam, Cairo)
- Contact form with fields:
  - Name (required)
  - Email (required)
  - Phone (optional)
  - Company name (optional)
  - Subject (required)
  - Message (required)
- Form submission confirmation
- Business hours (if provided by admin)

### FR-2: SEO Optimization

- Unique meta titles and descriptions for each page
- Semantic HTML structure with proper heading hierarchy
- Alt text for all images
- Clean URL structure (e.g., /services/fire-fighting)
- XML sitemap generation
- robots.txt configuration
- Open Graph and Twitter Card meta tags
- Schema.org structured data for:
  - Organization
  - LocalBusiness
  - Services
  - BreadcrumbList
- Page load performance optimization
- Mobile-first responsive design
- Arabic language support consideration (future)

### FR-3: Admin Dashboard

#### FR-3.1: Authentication & Authorization

- Secure login with email and password
- Password recovery via email
- Role-based access control (Admin, Super Admin)
- Session management with secure logout
- Activity logging for audit trail

#### FR-3.2: Content Management

- **Home Page Management**:
  - Edit hero section text and image
  - Manage featured projects selection
  - Update client logos
  - Edit milestone entries
- **Services Management**:
  - Add/edit/delete service categories
  - Manage service descriptions and bullet points
  - Upload and organize service images
- **Projects Management**:
  - Create new projects with all details
  - Upload multiple images per project
  - Assign service categories
  - Set publish status (draft/published)
  - Archive old projects
- **About Page Management**:
  - Edit company description and history
  - Update vision/mission statements
  - Manage milestones
- **Contact Management**:
  - View all form submissions
  - Mark as read/unread/archived
  - Export submissions (CSV/Excel)
  - Update contact information
- **SEO Management**:
  - Edit page meta titles and descriptions
  - Manage URL slugs
  - Configure Open Graph images

#### FR-3.3: Media Management

- Centralized media library
- Image upload with automatic optimization
- Image cropping and resizing
- Organize media in folders
- Search and filter media assets

---

## Non-Functional Requirements

### Performance

- Initial page load under 3 seconds on standard connections
- Time to interactive under 5 seconds
- Images optimized and lazy-loaded
- Server response time under 200ms

### Security

- HTTPS encryption for all traffic
- Protection against common vulnerabilities (XSS, CSRF, SQL Injection)
- Secure password hashing
- Rate limiting on forms and API endpoints
- Regular security updates

### Scalability

- Support for 1,000+ concurrent visitors
- Database design supporting growth to 500+ projects
- CDN-ready static asset delivery

### Reliability

- 99.5% uptime target
- Automated database backups
- Error logging and monitoring
- Graceful degradation on failures

### Accessibility

- WCAG 2.1 Level AA compliance target
- Keyboard navigation support
- Screen reader compatibility
- Sufficient color contrast ratios

### Infrastructure & Hosting

**Platform**: Hostinger VPS

- Single VPS server hosting all applications
- PM2 process manager for Node.js applications
- PostgreSQL database (self-hosted on VPS)
- Local file storage with Nginx serving static files

**Third-Party Services**:

- Google Maps API (embedded location map)
- Google Analytics 4 (visitor analytics)
- Google reCAPTCHA v3 (form spam protection)
- SendGrid/Resend (transactional emails)

**Deployment**:

- PM2 for process management and zero-downtime deployments
- Nginx as reverse proxy and static file server
- CI/CD via GitHub Actions (SSH deployment)
- SSL via Let's Encrypt (Certbot)

---

## Success Criteria

| Criterion               | Target                                | Measurement Method               |
| ----------------------- | ------------------------------------- | -------------------------------- |
| Page Load Time          | Under 3 seconds                       | User-perceived load time testing |
| Mobile Usability        | Score 90+                             | Industry-standard mobile testing |
| SEO Readiness           | All pages indexed                     | Search engine visibility check   |
| Content Updates         | Admin can update within 5 minutes     | Task completion timing           |
| Contact Form Completion | Under 2 minutes                       | User task testing                |
| Visitor Engagement      | Average 3+ pages per visit            | Analytics after launch           |
| Inquiry Conversion      | 5%+ of visitors contact               | Analytics after launch           |
| Admin Satisfaction      | Staff can manage without tech support | User feedback survey             |

---

## Key Entities

### Service

- ID (unique identifier)
- Title (e.g., "Fire Fighting & Alarm Systems")
- Slug (URL-friendly: fire-fighting-alarm-systems)
- Description (rich text)
- Features (list of capabilities)
- Icon/thumbnail image
- Gallery images
- Display order
- Status (draft/published)
- Created/Updated timestamps

### Project

- ID (unique identifier)
- Title
- Slug
- Client name (optional, may be confidential)
- Description (rich text)
- Service categories (many-to-many relationship)
- Completion year
- Featured image
- Gallery images
- Status (draft/published/archived)
- Featured flag (for homepage)
- Created/Updated timestamps

### ContactSubmission

- ID (unique identifier)
- Sender name
- Email
- Phone (optional)
- Company (optional)
- Subject
- Message
- Status (new/read/archived)
- IP address (for spam prevention)
- Submitted timestamp
- Read timestamp

### User (Admin)

- ID (unique identifier)
- Name
- Email
- Password (hashed)
- Role (admin/super_admin)
- Avatar (optional)
- Last login timestamp
- Status (active/inactive)
- Created/Updated timestamps

### Media

- ID (unique identifier)
- Filename
- Original filename
- File path/URL
- File type (image/document)
- File size
- Dimensions (for images)
- Alt text
- Folder/category
- Uploaded by (user reference)
- Created timestamp

### PageContent

- ID (unique identifier)
- Page identifier (home/about/services/contact)
- Section identifier
- Content (JSON structure for flexible content)
- Meta title
- Meta description
- OG image
- Updated by (user reference)
- Updated timestamp

### Milestone

- ID (unique identifier)
- Year
- Title
- Description
- Display order
- Status (visible/hidden)

### Client (Logo)

- ID (unique identifier)
- Name
- Logo image
- Website URL (optional)
- Display order
- Status (visible/hidden)

---

## Assumptions

1. Factory Egypt will provide high-resolution images for services and projects
2. Content will primarily be in English with potential Arabic support in future phases
3. **Hostinger VPS** hosting with self-managed PostgreSQL database
4. **Domain already acquired** by Factory Egypt
5. Email service (SendGrid/Resend) for notifications and password recovery
6. Initial content migration will be performed during implementation
7. Admin users will have basic computer literacy
8. Standard business hours apply for support expectations
9. Google Maps API key will be provided or acquired
10. Brand assets (logo, colors) available from existing company materials
11. VPS has sufficient resources (minimum 2GB RAM, 2 vCPU recommended)

---

## MVP Scope (Phase 1 - Quick Launch)

**Included in Initial Release:**

- ✅ All 5 public pages (Home, Services, Projects, About, Contact)
- ✅ Contact form with email notifications
- ✅ Google Maps embed on Contact page
- ✅ Basic SEO (meta tags, sitemap, structured data)
- ✅ Admin dashboard with core content management
- ✅ Services and Projects CRUD operations
- ✅ Media library (upload/organize images)
- ✅ Contact submissions management
- ✅ Responsive mobile design
- ✅ Google Analytics integration

**Deferred to Phase 2 (Enhancements):**

- 🔄 Advanced SEO management dashboard
- 🔄 Image cropping/editing in admin
- 🔄 Bulk media operations
- 🔄 Activity audit logs
- 🔄 Email notification preferences
- 🔄 Advanced project filtering/search
- 🔄 Performance optimizations (CDN, caching)

## Out of Scope

- E-commerce functionality / online payments
- Multi-language support (Phase 1 - English only)
- Customer portal / client login area
- Live chat support
- Mobile application
- Integration with external CRM systems
- Automated marketing features
- Blog/news section
- Job postings/careers page
- Online quotation system

---

## Dependencies

- Domain DNS configuration (domain already owned)
- SSL certificate provisioning (Certbot/Let's Encrypt)
- Email service setup (SendGrid/Resend)
- Hostinger VPS provisioning and initial server setup
- PM2 and Node.js installation on VPS
- Nginx configuration as reverse proxy
- PostgreSQL installation and configuration
- Google Maps API key
- Google Analytics property setup
- High-quality images and content from Factory Egypt
- Brand guidelines and logo assets (from existing materials)

## Initial Setup Data

**First Admin User**:

- Email: admin@admin.com
- Role: Super Admin
- Password: Set during first deployment (force change on first login)

---

## Risks & Mitigations

| Risk                                      | Impact | Likelihood | Mitigation                                                      |
| ----------------------------------------- | ------ | ---------- | --------------------------------------------------------------- |
| Delayed content/images from client        | Medium | Medium     | Start with placeholder content; provide content checklist early |
| Staff unfamiliar with CMS                 | Medium | Medium     | Create user guides; provide training session                    |
| SEO takes time to show results            | Low    | High       | Set realistic expectations; implement analytics from day one    |
| High-resolution images affect performance | Medium | Medium     | Implement automatic image optimization                          |
| Contact form spam                         | Low    | High       | Implement CAPTCHA and rate limiting                             |

---

## Open Questions

None - All requirements clarified and confirmed:

- ✅ Design: Brand-aligned using existing Factory Egypt materials
- ✅ Hosting: **Hostinger VPS with PM2** (self-managed)
- ✅ Maps: Google Maps embed
- ✅ Domain: Already owned by client
- ✅ Admin: admin@admin.com (Super Admin)
- ✅ Approach: MVP first, enhancements later

---

## Appendix

### Company Information Reference

**Factory Egypt**  
Established: 2016  
Address: Street.9 BLD 90 APRT 1 - First Floor, El Mokattam, Cairo, Egypt, 11571  
Phone: +20 11 42287774  
Email: info@factoryegypt.com  
LinkedIn: linkedin.com/company/factoryegypt

**Services:**

1. Fire Fighting & Alarm Systems
2. Pipe Lines
3. Fabrication & Maintenance
4. Engineering Solutions
5. Vehicle Batteries

**Key Clients:**

- Pepsi
- Henkel
- Coca Cola
- Suez Canal Authority
- Lesaffre
- Metro
- Mitsubishi
