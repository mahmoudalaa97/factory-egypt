# 🚀 Running All Three Projects Together

## Quick Start

### Run Everything at Once (Recommended)

```bash
cd /Users/java/Documents/factory_egypt
pnpm dev:apps
```

This command starts:

- 🌐 **Web**: http://localhost:3000 (Next.js)
- ⚙️ **API**: http://localhost:3001 (NestJS)
- 🛠️ **Admin**: http://localhost:3002 (Next.js)

---

## Prerequisites

### 1️⃣ PostgreSQL Database (Required for API)

The API needs a running PostgreSQL database. You have two options:

#### **Option A: Using Docker (Easiest)**

```bash
docker run --name factory-egypt-db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=factory_egypt \
  -p 5432:5432 \
  -d postgres:15
```

#### **Option B: Local PostgreSQL**

If PostgreSQL is already running locally:

```bash
# Create database
createdb factory_egypt
```

---

### 2️⃣ Setup Environment Variables

**Root `.env`:**

```bash
DATABASE_URL="postgresql://postgres:password@localhost:5432/factory_egypt?schema=public"
```

**Web `.env.local`:**

```bash
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_WEB_URL=http://localhost:3000
```

**Admin `.env.local`:**

```bash
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_ADMIN_URL=http://localhost:3002
```

**API `.env`:**

```bash
NODE_ENV=development
PORT_API=3001
DATABASE_URL="postgresql://postgres:password@localhost:5432/factory_egypt?schema=public"
JWT_SECRET=your-secret-key
NEXT_PUBLIC_WEB_URL=http://localhost:3000
```

---

### 3️⃣ Setup Database (First Time Only)

```bash
# Generate Prisma client
pnpm db:generate

# Push schema to database
pnpm db:push

# Seed with sample data
pnpm db:seed
```

---

## Running Projects

### Option 1: All Together (Turbo)

```bash
cd /Users/java/Documents/factory_egypt
pnpm dev:apps
```

**Ports Used:**

- Web: **3000**
- API: **3001**
- Admin: **3002**

---

### Option 2: Separate Terminals

Open 3 separate terminal windows:

**Terminal 1 - Web:**

```bash
cd /Users/java/Documents/factory_egypt
pnpm --filter @factory-egypt/web dev
```

**Terminal 2 - API:**

```bash
cd /Users/java/Documents/factory_egypt
pnpm --filter @factory-egypt/api start:dev
```

**Terminal 3 - Admin:**

```bash
cd /Users/java/Documents/factory_egypt
pnpm --filter @factory-egypt/admin dev
```

---

### Option 3: Individual Apps

```bash
# Only Web
pnpm --filter @factory-egypt/web dev

# Only API
pnpm --filter @factory-egypt/api start:dev

# Only Admin
pnpm --filter @factory-egypt/admin dev
```

---

## Access URLs

| App          | URL                       | Purpose         |
| ------------ | ------------------------- | --------------- |
| **Web**      | http://localhost:3000     | Public website  |
| **API**      | http://localhost:3001     | REST API        |
| **API Docs** | http://localhost:3001/api | Swagger UI      |
| **Admin**    | http://localhost:3002     | Admin dashboard |

---

## Admin Login

After database setup, use:

**Email:** admin@admin.com  
**Password:** admin123

---

## Troubleshooting

### Port Already in Use

```bash
# Kill processes on ports 3000, 3001, 3002
lsof -ti:3000,3001,3002 | xargs kill -9
```

### Database Connection Error

1. Check PostgreSQL is running:

```bash
psql -U postgres -d factory_egypt
```

2. Verify DATABASE_URL in `.env`

3. Recreate database:

```bash
dropdb factory_egypt
createdb factory_egypt
pnpm db:push
pnpm db:seed
```

### Module Not Found Errors

```bash
# Reinstall dependencies
pnpm install

# Clear caches
pnpm clean
pnpm install
```

### API Won't Start

Make sure you're not on the API port:

```bash
lsof -i :3001
```

---

## Common Commands

```bash
# Build all projects
pnpm build

# Lint all projects
pnpm lint:fix

# Format code
pnpm format

# Test
pnpm test

# View database with Prisma Studio
pnpm db:studio

# Seed database with sample data
pnpm db:seed

# Reset database (DESTRUCTIVE)
pnpm db:reset
```

---

## Project Ports Configuration

All ports are configured in `package.json` scripts:

**Web** (`apps/web/package.json`):

```json
"dev": "next dev -p 3000"
```

**API** (`apps/api/package.json`):

```json
"start:dev": "PORT=3001 nest start --watch"
```

**Admin** (`apps/admin/package.json`):

```json
"dev": "next dev -p 3002"
```

---

## Project Structure

```
factory-egypt/
├── apps/
│   ├── web/          (Port 3000) - Public website
│   ├── api/          (Port 3001) - Backend API
│   └── admin/        (Port 3002) - Admin panel
├── packages/
│   ├── types/        - Shared types
│   ├── ui/           - Shared UI components
│   ├── utils/        - Shared utilities
│   ├── config/       - Shared config
│   └── database/     - Prisma setup
└── package.json      - Root configuration
```

---

## Full System Diagram

```
┌─────────────────────────────────────────────────────┐
│           Factory Egypt Monorepo                     │
├─────────────────────────────────────────────────────┤
│                                                      │
│  🌐 Web (3000)          ⚙️ API (3001)  🛠️ Admin (3002)  │
│  ├─ Next.js 14          ├─ NestJS       ├─ Next.js 14    │
│  ├─ Pages               ├─ Controllers  ├─ Pages         │
│  ├─ Components          ├─ Services     ├─ Dashboards    │
│  └─ SEO                 ├─ Guards       └─ Forms         │
│                         ├─ Interceptors                  │
│                         └─ Database                      │
│                              ↓                           │
│                     ┌────────────────┐                   │
│                     │ PostgreSQL 15  │                   │
│                     │ (Port 5432)    │                   │
│                     └────────────────┘                   │
│                                                          │
└─────────────────────────────────────────────────────┘
```

---

## Performance Tips

1. **Use turbo caching**: `pnpm dev:apps` with Turbo handles caching automatically
2. **Reduce watch files**: Exclude `node_modules`, `dist`, `.next`
3. **Increase Node memory** if needed:
   ```bash
   NODE_OPTIONS=--max-old-space-size=4096 pnpm dev:apps
   ```

---

## Next Steps

1. ✅ Start all three apps with `pnpm dev:apps`
2. 🌐 Visit http://localhost:3000 (Web)
3. 🛠️ Visit http://localhost:3002 (Admin)
4. ⚙️ API at http://localhost:3001

**Enjoy developing!** 🚀
