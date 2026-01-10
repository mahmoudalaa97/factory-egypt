# Data Model: Factory Egypt CMS

**Feature**: Factory Egypt Corporate Website with CMS  
**Created**: January 8, 2026

---

## Entity Relationship Diagram

```
┌─────────────┐       ┌─────────────────┐       ┌─────────────┐
│    User     │       │     Service     │◄─────►│   Project   │
├─────────────┤       ├─────────────────┤  M:N  ├─────────────┤
│ id          │       │ id              │       │ id          │
│ email       │       │ title           │       │ title       │
│ password    │       │ slug            │       │ slug        │
│ name        │       │ description     │       │ client      │
│ role        │       │ features[]      │       │ description │
│ avatar      │       │ icon            │       │ year        │
│ isActive    │       │ thumbnail       │       │ featured    │
│ lastLogin   │       │ images[]        │       │ thumbnail   │
│ createdAt   │       │ order           │       │ images[]    │
│ updatedAt   │       │ status          │       │ status      │
└──────┬──────┘       │ createdAt       │       │ createdAt   │
       │              │ updatedAt       │       │ updatedAt   │
       │              └─────────────────┘       └─────────────┘
       │
       │ 1:N
       ▼
┌─────────────────┐       ┌───────────────────┐
│     Media       │       │ ContactSubmission │
├─────────────────┤       ├───────────────────┤
│ id              │       │ id                │
│ filename        │       │ name              │
│ originalName    │       │ email             │
│ path            │       │ phone             │
│ mimeType        │       │ company           │
│ size            │       │ subject           │
│ width           │       │ message           │
│ height          │       │ status            │
│ altText         │       │ ipAddress         │
│ folder          │       │ readAt            │
│ uploadedById    │       │ createdAt         │
│ createdAt       │       └───────────────────┘
└─────────────────┘

┌─────────────────┐       ┌─────────────┐       ┌─────────────────┐
│  PageContent    │       │  Milestone  │       │     Client      │
├─────────────────┤       ├─────────────┤       ├─────────────────┤
│ id              │       │ id          │       │ id              │
│ page            │       │ year        │       │ name            │
│ section         │       │ title       │       │ logo            │
│ content (JSON)  │       │ description │       │ website         │
│ metaTitle       │       │ order       │       │ order           │
│ metaDesc        │       │ isVisible   │       │ isVisible       │
│ ogImage         │       └─────────────┘       └─────────────────┘
│ updatedById     │
│ updatedAt       │       ┌─────────────────┐
└─────────────────┘       │   SeoSettings   │
                          ├─────────────────┤
                          │ id              │
                          │ page            │
                          │ metaTitle       │
                          │ metaDescription │
                          │ ogImage         │
                          │ keywords[]      │
                          └─────────────────┘
```

---

## Detailed Entity Specifications

### 1. User

Admin users who manage the CMS.

| Field       | Type     | Constraints        | Description            |
| ----------- | -------- | ------------------ | ---------------------- |
| `id`        | CUID     | PK, auto-generated | Unique identifier      |
| `email`     | String   | Unique, required   | Login email            |
| `password`  | String   | Required, hashed   | bcrypt hashed password |
| `name`      | String   | Required           | Display name           |
| `role`      | Enum     | ADMIN, SUPER_ADMIN | Permission level       |
| `avatar`    | String   | Optional           | Profile image URL      |
| `isActive`  | Boolean  | Default: true      | Account status         |
| `lastLogin` | DateTime | Optional           | Last login timestamp   |
| `createdAt` | DateTime | Auto               | Record creation        |
| `updatedAt` | DateTime | Auto               | Last modification      |

**Validation Rules:**

- Email: Valid email format
- Password: Min 8 chars, 1 uppercase, 1 number
- Name: 2-100 characters

**State Transitions:**

- Active → Inactive (deactivate)
- Inactive → Active (reactivate)

---

### 2. Service

Service categories offered by Factory Egypt.

| Field         | Type     | Constraints        | Description             |
| ------------- | -------- | ------------------ | ----------------------- |
| `id`          | CUID     | PK, auto-generated | Unique identifier       |
| `title`       | String   | Required           | Service name            |
| `slug`        | String   | Unique, required   | URL-friendly identifier |
| `description` | Text     | Required           | Rich text description   |
| `features`    | String[] | Optional           | List of capabilities    |
| `icon`        | String   | Optional           | Icon identifier or URL  |
| `thumbnail`   | String   | Optional           | Card thumbnail URL      |
| `images`      | String[] | Optional           | Gallery image URLs      |
| `order`       | Int      | Default: 0         | Display order           |
| `status`      | Enum     | DRAFT, PUBLISHED   | Visibility status       |
| `createdAt`   | DateTime | Auto               | Record creation         |
| `updatedAt`   | DateTime | Auto               | Last modification       |

**Validation Rules:**

- Title: 3-200 characters
- Slug: Lowercase, alphanumeric + hyphens only
- Description: Min 50 characters

**State Transitions:**

- DRAFT → PUBLISHED (publish)
- PUBLISHED → DRAFT (unpublish)

**Initial Data (Seed):**

1. Fire Fighting & Alarm Systems
2. Pipe Lines
3. Fabrication & Maintenance
4. Engineering Solutions
5. Vehicle Batteries

---

### 3. Project

Portfolio projects completed by Factory Egypt.

| Field         | Type     | Constraints                | Description                       |
| ------------- | -------- | -------------------------- | --------------------------------- |
| `id`          | CUID     | PK, auto-generated         | Unique identifier                 |
| `title`       | String   | Required                   | Project name                      |
| `slug`        | String   | Unique, required           | URL-friendly identifier           |
| `client`      | String   | Optional                   | Client name (may be confidential) |
| `description` | Text     | Required                   | Project details                   |
| `year`        | Int      | Required                   | Completion year                   |
| `featured`    | Boolean  | Default: false             | Show on homepage                  |
| `thumbnail`   | String   | Optional                   | Card thumbnail URL                |
| `images`      | String[] | Optional                   | Gallery image URLs                |
| `status`      | Enum     | DRAFT, PUBLISHED, ARCHIVED | Visibility status                 |
| `createdAt`   | DateTime | Auto                       | Record creation                   |
| `updatedAt`   | DateTime | Auto                       | Last modification                 |

**Relationships:**

- Many-to-Many with Service (via join table)

**Validation Rules:**

- Title: 3-200 characters
- Year: 2000-current year
- Description: Min 50 characters

**State Transitions:**

- DRAFT → PUBLISHED
- PUBLISHED → DRAFT
- PUBLISHED → ARCHIVED
- DRAFT → ARCHIVED

---

### 4. ContactSubmission

Contact form submissions from website visitors.

| Field       | Type     | Constraints         | Description          |
| ----------- | -------- | ------------------- | -------------------- |
| `id`        | CUID     | PK, auto-generated  | Unique identifier    |
| `name`      | String   | Required            | Sender's name        |
| `email`     | String   | Required            | Sender's email       |
| `phone`     | String   | Optional            | Phone number         |
| `company`   | String   | Optional            | Company name         |
| `subject`   | String   | Required            | Message subject      |
| `message`   | Text     | Required            | Full message         |
| `status`    | Enum     | NEW, READ, ARCHIVED | Processing status    |
| `ipAddress` | String   | Optional            | For spam tracking    |
| `readAt`    | DateTime | Optional            | When marked as read  |
| `createdAt` | DateTime | Auto                | Submission timestamp |

**Validation Rules:**

- Name: 2-100 characters
- Email: Valid email format
- Subject: 5-200 characters
- Message: 10-5000 characters

**State Transitions:**

- NEW → READ (mark read)
- READ → ARCHIVED (archive)
- NEW → ARCHIVED (archive directly)

---

### 5. Media

Uploaded files (images, documents).

| Field          | Type     | Constraints        | Description          |
| -------------- | -------- | ------------------ | -------------------- |
| `id`           | CUID     | PK, auto-generated | Unique identifier    |
| `filename`     | String   | Required           | Stored filename      |
| `originalName` | String   | Required           | Original upload name |
| `path`         | String   | Required           | File path or URL     |
| `mimeType`     | String   | Required           | File MIME type       |
| `size`         | Int      | Required           | File size in bytes   |
| `width`        | Int      | Optional           | Image width (px)     |
| `height`       | Int      | Optional           | Image height (px)    |
| `altText`      | String   | Optional           | Image alt text (SEO) |
| `folder`       | String   | Default: "general" | Organization folder  |
| `uploadedById` | String   | FK to User         | Uploader reference   |
| `createdAt`    | DateTime | Auto               | Upload timestamp     |

**Validation Rules:**

- Allowed types: image/jpeg, image/png, image/webp, image/gif, application/pdf
- Max size: 10MB
- Max dimensions: 4096x4096 for images

**Folders:**

- `general` - Default
- `services` - Service images
- `projects` - Project images
- `clients` - Client logos
- `content` - Page content images

---

### 6. PageContent

Editable page content sections.

| Field         | Type     | Constraints        | Description                |
| ------------- | -------- | ------------------ | -------------------------- |
| `id`          | CUID     | PK, auto-generated | Unique identifier          |
| `page`        | String   | Required           | Page identifier            |
| `section`     | String   | Required           | Section identifier         |
| `content`     | JSON     | Required           | Flexible content structure |
| `metaTitle`   | String   | Optional           | SEO meta title             |
| `metaDesc`    | Text     | Optional           | SEO meta description       |
| `ogImage`     | String   | Optional           | Open Graph image URL       |
| `updatedById` | String   | FK to User         | Last editor reference      |
| `updatedAt`   | DateTime | Auto               | Last modification          |

**Unique Constraint:** (page, section)

**Page + Section Examples:**

| Page    | Section | Content Structure                  |
| ------- | ------- | ---------------------------------- |
| home    | hero    | `{ title, subtitle, image, cta }`  |
| home    | intro   | `{ heading, text }`                |
| about   | history | `{ heading, paragraphs[] }`        |
| about   | vision  | `{ heading, text }`                |
| contact | info    | `{ address, phone, email, hours }` |

---

### 7. Milestone

Company timeline milestones.

| Field         | Type    | Constraints        | Description       |
| ------------- | ------- | ------------------ | ----------------- |
| `id`          | CUID    | PK, auto-generated | Unique identifier |
| `year`        | Int     | Required           | Milestone year    |
| `title`       | String  | Required           | Milestone title   |
| `description` | Text    | Required           | Details           |
| `order`       | Int     | Default: 0         | Display order     |
| `isVisible`   | Boolean | Default: true      | Show on website   |

**Initial Data (Seed):**

- 2016: Relocation projects expansion
- 2018: Pipeline erection services
- 2020: Fire fighting systems and battery agency
- 2022: Hospital fire fighting projects
- 2024: Integrated mega projects

---

### 8. Client

Client logos for showcase.

| Field       | Type    | Constraints        | Description        |
| ----------- | ------- | ------------------ | ------------------ |
| `id`        | CUID    | PK, auto-generated | Unique identifier  |
| `name`      | String  | Required           | Client name        |
| `logo`      | String  | Required           | Logo image URL     |
| `website`   | String  | Optional           | Client website URL |
| `order`     | Int     | Default: 0         | Display order      |
| `isVisible` | Boolean | Default: true      | Show on website    |

**Initial Data (Seed):**

- Pepsi
- Henkel
- Coca Cola
- Suez Canal Authority
- Lesaffre
- Metro
- Mitsubishi

---

### 9. SeoSettings

Per-page SEO configuration.

| Field             | Type     | Constraints        | Description       |
| ----------------- | -------- | ------------------ | ----------------- |
| `id`              | CUID     | PK, auto-generated | Unique identifier |
| `page`            | String   | Unique, required   | Page identifier   |
| `metaTitle`       | String   | Required           | SEO title         |
| `metaDescription` | Text     | Required           | SEO description   |
| `ogImage`         | String   | Optional           | Open Graph image  |
| `keywords`        | String[] | Optional           | SEO keywords      |

**Pages:**

- home
- services
- projects
- about
- contact

---

## Indexes

```sql
-- Performance indexes
CREATE INDEX idx_services_status ON "Service"(status);
CREATE INDEX idx_services_order ON "Service"(order);
CREATE INDEX idx_projects_status ON "Project"(status);
CREATE INDEX idx_projects_year ON "Project"(year);
CREATE INDEX idx_projects_featured ON "Project"(featured);
CREATE INDEX idx_contact_status ON "ContactSubmission"(status);
CREATE INDEX idx_contact_created ON "ContactSubmission"("createdAt" DESC);
CREATE INDEX idx_media_folder ON "Media"(folder);
CREATE INDEX idx_page_content_page ON "PageContent"(page);
```

---

## Data Seeding

Initial data to populate on first deployment:

### Super Admin User

```json
{
  "email": "admin@admin.com",
  "name": "Super Admin",
  "role": "SUPER_ADMIN",
  "password": "<hashed-temp-password>"
}
```

### Services

5 services with descriptions from company profile

### Milestones

5 milestones (2016, 2018, 2020, 2022, 2024)

### Clients

7 client logos (Pepsi, Henkel, Coca Cola, etc.)

### Page Content

Initial content for home, about, contact pages

### SEO Settings

Default meta titles/descriptions for all pages
