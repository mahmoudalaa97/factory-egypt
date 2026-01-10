# Research & Technology Decisions

**Feature**: Factory Egypt Corporate Website with CMS  
**Created**: January 8, 2026

---

## 1. Frontend Framework

### Decision: Next.js 14 with App Router

**Rationale:**

- Server-side rendering (SSR) for SEO-critical pages
- Static generation (SSG) for content pages with ISR
- App Router provides better layouts and loading states
- Built-in image optimization
- Excellent TypeScript support

**Alternatives Considered:**

| Option               | Pros                             | Cons                              | Decision    |
| -------------------- | -------------------------------- | --------------------------------- | ----------- |
| Next.js (App Router) | SSR/SSG, SEO, image optimization | Learning curve for App Router     | ✅ Selected |
| Remix                | Great DX, nested routing         | Smaller ecosystem                 | ❌          |
| Astro                | Excellent for static             | Less suitable for admin dashboard | ❌          |
| Nuxt (Vue)           | Similar to Next.js               | Team more familiar with React     | ❌          |

---

## 2. Backend Framework

### Decision: NestJS

**Rationale:**

- Modular architecture fits CMS requirements
- Built-in support for validation, guards, interceptors
- Excellent TypeScript integration
- Active community and documentation
- Easy to implement RBAC

**Alternatives Considered:**

| Option           | Pros                                        | Cons                      | Decision    |
| ---------------- | ------------------------------------------- | ------------------------- | ----------- |
| NestJS           | Modular, TypeScript-first, enterprise-ready | Slightly verbose          | ✅ Selected |
| Express + custom | Lightweight, flexible                       | More boilerplate needed   | ❌          |
| Fastify          | Very fast                                   | Less structured           | ❌          |
| tRPC             | End-to-end type safety                      | Overkill for this project | ❌          |

---

## 3. Database

### Decision: PostgreSQL with Prisma ORM

**Rationale:**

- Relational data model fits content management
- JSON columns for flexible page content
- Array columns for images and features
- Prisma provides type safety and migrations
- Easy to self-host on VPS

**Alternatives Considered:**

| Option              | Pros                              | Cons                              | Decision    |
| ------------------- | --------------------------------- | --------------------------------- | ----------- |
| PostgreSQL + Prisma | Relational, type-safe, migrations | Requires setup                    | ✅ Selected |
| MongoDB             | Flexible schema                   | Over-engineered for this use case | ❌          |
| MySQL               | Widely used                       | Less features than PostgreSQL     | ❌          |
| SQLite              | Simple                            | Not suitable for production CMS   | ❌          |

---

## 4. Styling Approach

### Decision: Tailwind CSS

**Rationale:**

- Rapid development with utility classes
- Consistent design system
- Easy responsive design
- Small production bundle (purged)
- Works well with component-based architecture

**Alternatives Considered:**

| Option            | Pros                           | Cons              | Decision    |
| ----------------- | ------------------------------ | ----------------- | ----------- |
| Tailwind CSS      | Fast, consistent, small bundle | Learning curve    | ✅ Selected |
| CSS Modules       | Scoped styles                  | More verbose      | ❌          |
| styled-components | CSS-in-JS                      | Runtime overhead  | ❌          |
| Chakra UI         | Pre-built components           | Less customizable | ❌          |

---

## 5. Authentication Strategy

### Decision: JWT with HTTP-only Cookies

**Rationale:**

- Stateless authentication
- Works well with separate admin domain
- HTTP-only cookies prevent XSS token theft
- Refresh token rotation for security

**Implementation Details:**

- Access token: 15 minutes expiry
- Refresh token: 7 days expiry, stored in HTTP-only cookie
- Password hashing: bcrypt with 12 rounds
- Rate limiting: 5 login attempts per minute

**Alternatives Considered:**

| Option                  | Pros                   | Cons                         | Decision    |
| ----------------------- | ---------------------- | ---------------------------- | ----------- |
| JWT + HTTP-only cookies | Secure, stateless      | Slightly complex             | ✅ Selected |
| Session-based           | Simple                 | Requires session store       | ❌          |
| NextAuth.js             | Easy setup             | Overkill for admin-only auth | ❌          |
| OAuth only              | No password management | Users need external accounts | ❌          |

---

## 6. Image Handling

### Decision: Local Storage + Sharp Optimization

**Rationale:**

- Cost-effective (no cloud storage fees)
- Nginx serves static files efficiently
- Sharp library for server-side optimization
- Simple backup strategy

**Implementation:**

- Upload to `/var/www/factory-egypt/uploads`
- Process with Sharp: resize, compress, convert to WebP
- Generate thumbnails automatically
- Nginx serves with long cache headers

**Alternatives Considered:**

| Option        | Pros                     | Cons                   | Decision    |
| ------------- | ------------------------ | ---------------------- | ----------- |
| Local + Sharp | Cost-effective, simple   | Manual backup needed   | ✅ Selected |
| Cloudinary    | Powerful transformations | Monthly cost           | ❌          |
| AWS S3        | Scalable                 | Added complexity, cost | ❌          |
| Uploadthing   | Easy integration         | External dependency    | ❌          |

---

## 7. Rich Text Editor

### Decision: TipTap

**Rationale:**

- Headless, fully customizable
- React-friendly
- Extensible with custom nodes
- Outputs clean HTML or JSON
- Active development

**Alternatives Considered:**

| Option   | Pros                           | Cons                     | Decision    |
| -------- | ------------------------------ | ------------------------ | ----------- |
| TipTap   | Headless, customizable, modern | Requires styling         | ✅ Selected |
| Slate    | Very flexible                  | Complex API              | ❌          |
| Quill    | Easy to use                    | Dated, less customizable | ❌          |
| CKEditor | Feature-rich                   | Heavy, licensing         | ❌          |

---

## 8. Form Handling

### Decision: React Hook Form + Zod

**Rationale:**

- Performance optimized (uncontrolled inputs)
- Zod provides runtime validation + TypeScript types
- Easy integration with form libraries
- Shared validation between client and server

**Alternatives Considered:**

| Option                | Pros                  | Cons                  | Decision    |
| --------------------- | --------------------- | --------------------- | ----------- |
| React Hook Form + Zod | Performant, type-safe | Two libraries         | ✅ Selected |
| Formik + Yup          | Popular               | Performance issues    | ❌          |
| React Final Form      | Flexible              | Less active           | ❌          |
| Native forms          | Simple                | No validation helpers | ❌          |

---

## 9. State Management (Admin)

### Decision: TanStack Query (React Query)

**Rationale:**

- Server state management (not client state)
- Built-in caching, refetching, mutations
- Optimistic updates for better UX
- Reduces boilerplate significantly

**Alternatives Considered:**

| Option                    | Pros                  | Cons                        | Decision    |
| ------------------------- | --------------------- | --------------------------- | ----------- |
| TanStack Query            | Server state, caching | Learning curve              | ✅ Selected |
| SWR                       | Simple                | Less features               | ❌          |
| Redux Toolkit + RTK Query | Full state management | Overkill                    | ❌          |
| Zustand                   | Lightweight           | Need separate data fetching | ❌          |

---

## 10. Email Service

### Decision: SendGrid

**Rationale:**

- Generous free tier (100 emails/day)
- Reliable delivery
- Easy API integration
- Good documentation

**Use Cases:**

- Contact form notifications to admin
- Password reset emails
- (Future) Inquiry auto-responses

**Alternatives Considered:**

| Option        | Pros                | Cons                  | Decision    |
| ------------- | ------------------- | --------------------- | ----------- |
| SendGrid      | Reliable, free tier | Needs account setup   | ✅ Selected |
| Resend        | Developer-friendly  | Newer, less proven    | ❌          |
| AWS SES       | Cheap at scale      | Complex setup         | ❌          |
| SMTP (direct) | No third party      | Deliverability issues | ❌          |

---

## 11. Monorepo Tool

### Decision: Turborepo with PNPM

**Rationale:**

- Fast builds with caching
- Simple configuration
- Works great with PNPM workspaces
- Remote caching option for CI

**Alternatives Considered:**

| Option           | Pros                       | Cons                    | Decision    |
| ---------------- | -------------------------- | ----------------------- | ----------- |
| Turborepo + PNPM | Fast, simple, good caching | Vercel-owned            | ✅ Selected |
| Nx               | Feature-rich               | Steeper learning curve  | ❌          |
| Lerna            | Established                | Slower, less active     | ❌          |
| Yarn Workspaces  | Built into Yarn            | Less build optimization | ❌          |

---

## 12. Deployment Strategy

### Decision: PM2 on Hostinger VPS

**Rationale:**

- Cost-effective (~$8-12/month)
- Full control over server
- PM2 provides zero-downtime deployments
- Nginx handles SSL and static files

**Deployment Flow:**

1. Push to `main` branch
2. GitHub Actions SSH into VPS
3. Pull latest code
4. Install dependencies, build
5. PM2 reload (zero-downtime)

**Alternatives Considered:**

| Option                    | Pros                         | Cons                      | Decision    |
| ------------------------- | ---------------------------- | ------------------------- | ----------- |
| Hostinger VPS + PM2       | Cost-effective, full control | Server management needed  | ✅ Selected |
| Vercel                    | Easy deployment              | Cost at scale, no backend | ❌          |
| Railway                   | Good DX                      | Higher cost               | ❌          |
| DigitalOcean App Platform | Managed                      | More expensive            | ❌          |

---

## 13. SEO Implementation

### Decision: Next.js Metadata API + Schema.org

**Implementation:**

- `generateMetadata` for dynamic meta tags
- `sitemap.ts` for dynamic XML sitemap
- `robots.ts` for robots.txt
- JSON-LD for structured data (Organization, LocalBusiness, BreadcrumbList)
- Open Graph and Twitter Card meta tags

**Tools:**

- next-sitemap (optional, for more control)
- schema-dts (TypeScript types for Schema.org)

---

## 14. Security Measures

### Implementation Decisions:

| Concern          | Solution                                    |
| ---------------- | ------------------------------------------- |
| XSS              | React auto-escaping, CSP headers            |
| CSRF             | SameSite cookies, CSRF tokens for mutations |
| SQL Injection    | Prisma parameterized queries                |
| Password Storage | bcrypt (12 rounds)                          |
| Rate Limiting    | express-rate-limit or NestJS throttler      |
| HTTPS            | Let's Encrypt via Certbot                   |
| File Upload      | Type validation, size limits, rename files  |
| Admin Access     | JWT + role-based guards                     |

---

## Summary of Key Decisions

| Category | Decision                | Key Reason            |
| -------- | ----------------------- | --------------------- |
| Frontend | Next.js 14 App Router   | SSR/SEO + modern DX   |
| Backend  | NestJS                  | Modular architecture  |
| Database | PostgreSQL + Prisma     | Type-safe, relational |
| Styling  | Tailwind CSS            | Rapid development     |
| Auth     | JWT + HTTP-only cookies | Secure, stateless     |
| Images   | Local + Sharp           | Cost-effective        |
| Editor   | TipTap                  | Customizable          |
| Forms    | React Hook Form + Zod   | Performant, type-safe |
| State    | TanStack Query          | Server state caching  |
| Email    | SendGrid                | Reliable, free tier   |
| Monorepo | Turborepo + PNPM        | Fast builds           |
| Hosting  | Hostinger VPS + PM2     | Cost-effective        |
