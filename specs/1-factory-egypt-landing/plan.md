# Implementation Plan: Factory Egypt Corporate Website with CMS

**Feature ID**: 1-factory-egypt-landing  
**Plan Created**: January 8, 2026  
**Status**: Ready for Development  
**Estimated Duration**: 4-5 weeks

---

## Technical Context

### Technology Stack

| Component         | Technology   | Version | Purpose                      |
| ----------------- | ------------ | ------- | ---------------------------- |
| Frontend (Public) | Next.js      | 14.x    | SEO-optimized public website |
| Frontend (Admin)  | Next.js      | 14.x    | Content management dashboard |
| Backend API       | NestJS       | 10.x    | RESTful API                  |
| Database          | PostgreSQL   | 15.x    | Relational data storage      |
| ORM               | Prisma       | 5.x     | Database access layer        |
| Styling           | Tailwind CSS | 3.x     | Utility-first CSS            |
| Process Manager   | PM2          | 5.x     | Node.js process management   |
| Web Server        | Nginx        | 1.24.x  | Reverse proxy + SSL          |
| Monorepo          | Turborepo    | 1.x     | Build orchestration          |
| Package Manager   | PNPM         | 8.x     | Fast, disk-efficient         |

### Infrastructure

| Resource        | Provider           | Details                    |
| --------------- | ------------------ | -------------------------- |
| VPS Server      | Hostinger          | Ubuntu 22.04 LTS, 2GB+ RAM |
| Database        | Self-hosted        | PostgreSQL on VPS          |
| SSL             | Let's Encrypt      | Auto-renewed via Certbot   |
| DNS             | Client's provider  | Domain already owned       |
| Email           | SendGrid           | Transactional emails       |
| Maps            | Google Maps        | Embedded location          |
| Analytics       | Google Analytics 4 | Visitor tracking           |
| Spam Protection | reCAPTCHA v3       | Form protection            |

---

## Development Phases

### Phase 1: Foundation (Week 1)

**Objective**: Set up monorepo, database, and basic infrastructure

| Task                                              | Priority | Estimate |
| ------------------------------------------------- | -------- | -------- |
| Initialize Turborepo monorepo with PNPM           | High     | 2h       |
| Create shared packages (types, ui, utils, config) | High     | 3h       |
| Set up Prisma schema and initial migrations       | High     | 4h       |
| Configure ESLint, Prettier, TypeScript            | Medium   | 2h       |
| Set up Docker Compose for local development       | Medium   | 2h       |
| Create environment configuration                  | High     | 1h       |
| Database seeding script with initial data         | High     | 3h       |

**Deliverables**:

- Working monorepo structure
- Database schema deployed
- Local development environment running

---

### Phase 2: Backend API (Week 1-2)

**Objective**: Build NestJS API with all endpoints

| Task                                               | Priority | Estimate |
| -------------------------------------------------- | -------- | -------- |
| NestJS project setup with modules                  | High     | 2h       |
| Authentication module (JWT, login, logout)         | High     | 6h       |
| Users module (CRUD, roles)                         | High     | 4h       |
| Services module (CRUD, public endpoints)           | High     | 4h       |
| Projects module (CRUD, filtering, public)          | High     | 5h       |
| Content module (page content, milestones, clients) | High     | 4h       |
| Contact module (submissions, export)               | High     | 3h       |
| Media module (upload, delete, list)                | High     | 5h       |
| SEO module (meta management)                       | Medium   | 2h       |
| API validation and error handling                  | High     | 3h       |
| Rate limiting and security middleware              | Medium   | 2h       |

**Deliverables**:

- Fully functional REST API
- All endpoints documented and tested
- Authentication working

---

### Phase 3: Public Website (Week 2-3)

**Objective**: Build SEO-optimized public-facing Next.js site

| Task                                           | Priority | Estimate |
| ---------------------------------------------- | -------- | -------- |
| Next.js app setup with App Router              | High     | 2h       |
| Layout components (header, footer, mobile nav) | High     | 4h       |
| Home page with all sections                    | High     | 8h       |
| Services page (listing + detail)               | High     | 6h       |
| Projects page (gallery + filtering + detail)   | High     | 8h       |
| About Us page                                  | High     | 4h       |
| Contact page with form + Google Maps           | High     | 5h       |
| SEO implementation (meta, sitemap, schema.org) | High     | 4h       |
| Responsive design and mobile optimization      | High     | 4h       |
| Image optimization and lazy loading            | Medium   | 2h       |
| Google Analytics integration                   | Medium   | 1h       |

**Deliverables**:

- Complete public website
- All 5 pages functional
- SEO fully implemented
- Mobile responsive

---

### Phase 4: Admin Dashboard (Week 3-4)

**Objective**: Build content management dashboard

| Task                                             | Priority | Estimate |
| ------------------------------------------------ | -------- | -------- |
| Next.js admin app setup                          | High     | 2h       |
| Authentication (login, logout, forgot password)  | High     | 4h       |
| Dashboard layout (sidebar, header)               | High     | 3h       |
| Services management (list, create, edit, delete) | High     | 6h       |
| Projects management (CRUD, image upload)         | High     | 6h       |
| Content editor (home, about, contact pages)      | High     | 5h       |
| Contact submissions (list, view, export)         | High     | 4h       |
| Media library (upload, organize, delete)         | High     | 5h       |
| Client logos management                          | Medium   | 2h       |
| Milestones management                            | Medium   | 2h       |
| SEO settings editor                              | Medium   | 2h       |
| User management (Super Admin only)               | Medium   | 3h       |

**Deliverables**:

- Fully functional admin dashboard
- All content manageable
- Media library working

---

### Phase 5: Integration & Polish (Week 4)

**Objective**: Connect all pieces and optimize

| Task                              | Priority | Estimate |
| --------------------------------- | -------- | -------- |
| Connect public site to API        | High     | 4h       |
| Connect admin to API              | High     | 4h       |
| End-to-end testing                | High     | 6h       |
| Performance optimization          | Medium   | 4h       |
| Security audit and fixes          | High     | 3h       |
| Error handling and loading states | Medium   | 3h       |
| Form validation polish            | Medium   | 2h       |
| Cross-browser testing             | Medium   | 2h       |

**Deliverables**:

- Integrated system
- All features tested
- Production-ready code

---

### Phase 6: Deployment (Week 5)

**Objective**: Deploy to Hostinger VPS with PM2

| Task                                             | Priority | Estimate |
| ------------------------------------------------ | -------- | -------- |
| VPS initial setup (Node, PM2, Nginx, PostgreSQL) | High     | 4h       |
| Configure Nginx reverse proxy                    | High     | 2h       |
| SSL certificate setup (Certbot)                  | High     | 1h       |
| Database migration and seeding                   | High     | 1h       |
| PM2 ecosystem configuration                      | High     | 2h       |
| GitHub Actions CI/CD pipeline                    | Medium   | 4h       |
| DNS configuration                                | High     | 1h       |
| Production environment testing                   | High     | 3h       |
| Content migration (from client)                  | High     | 4h       |
| Admin training documentation                     | Medium   | 3h       |

**Deliverables**:

- Live production website
- CI/CD pipeline working
- Admin documentation complete

---

## Risk Management

| Risk                          | Likelihood | Impact | Mitigation                                       |
| ----------------------------- | ---------- | ------ | ------------------------------------------------ |
| Content delays from client    | Medium     | Medium | Use placeholder content; provide checklist early |
| VPS performance issues        | Low        | High   | Monitor resources; scale VPS if needed           |
| Image optimization complexity | Medium     | Medium | Use sharp library; set size limits               |
| Scope creep                   | Medium     | High   | Stick to MVP; defer enhancements                 |
| Third-party API issues        | Low        | Medium | Implement fallbacks; cache where possible        |

---

## Success Metrics

| Metric          | Target  | Measurement  |
| --------------- | ------- | ------------ |
| Page Load (LCP) | < 2.5s  | Lighthouse   |
| Mobile Score    | 90+     | Lighthouse   |
| SEO Score       | 90+     | Lighthouse   |
| API Response    | < 200ms | Monitoring   |
| Uptime          | 99.5%   | Monitoring   |
| Admin Task Time | < 5 min | User testing |

---

## Dependencies Graph

```
┌─────────────────────────────────────────────────────────────┐
│                    Phase 1: Foundation                       │
│            (Monorepo, Database, Shared Packages)             │
└─────────────────────────┬───────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────────┐
│                    Phase 2: Backend API                      │
│          (NestJS, Authentication, All Endpoints)             │
└──────────────┬──────────────────────────────┬───────────────┘
               │                              │
               ▼                              ▼
┌──────────────────────────┐    ┌──────────────────────────────┐
│   Phase 3: Public Site   │    │   Phase 4: Admin Dashboard   │
│   (Next.js, SEO, Pages)  │    │   (Next.js, CMS Features)    │
└──────────────┬───────────┘    └──────────────┬───────────────┘
               │                               │
               └───────────────┬───────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                 Phase 5: Integration & Testing               │
└─────────────────────────────┬───────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    Phase 6: Deployment                       │
│             (VPS Setup, PM2, Nginx, Go Live)                 │
└─────────────────────────────────────────────────────────────┘
```

---

## Team Requirements

| Role                 | Responsibility            | Allocation |
| -------------------- | ------------------------- | ---------- |
| Full-Stack Developer | All development tasks     | 100%       |
| Designer (Optional)  | Brand assets extraction   | As needed  |
| Client Contact       | Content, images, feedback | As needed  |

---

## Post-Launch Plan

### Week 1 After Launch

- Monitor performance and errors
- Address urgent bugs
- Collect user feedback

### Month 1 After Launch

- Analytics review
- SEO performance check
- Plan Phase 2 enhancements

### Phase 2 Enhancements (Future)

- Advanced SEO dashboard
- Image cropping in admin
- Activity audit logs
- Performance optimizations (CDN)
- Email notification preferences
