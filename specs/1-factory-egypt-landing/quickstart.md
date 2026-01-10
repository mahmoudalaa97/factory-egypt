# Developer Quickstart Guide

**Project**: Factory Egypt Corporate Website with CMS  
**Created**: January 8, 2026

---

## Prerequisites

Ensure you have the following installed:

| Tool       | Version  | Check Command    |
| ---------- | -------- | ---------------- |
| Node.js    | 20.x LTS | `node --version` |
| PNPM       | 8.x      | `pnpm --version` |
| PostgreSQL | 15.x     | `psql --version` |
| Git        | 2.x      | `git --version`  |

### Install PNPM (if not installed)

```bash
npm install -g pnpm
```

---

## Quick Setup (5 minutes)

### 1. Clone Repository

```bash
git clone https://github.com/your-org/factory-egypt.git
cd factory-egypt
```

### 2. Install Dependencies

```bash
pnpm install
```

### 3. Set Up Environment

```bash
# Copy example env files
cp .env.example .env
cp apps/web/.env.example apps/web/.env.local
cp apps/admin/.env.example apps/admin/.env.local
cp apps/api/.env.example apps/api/.env
```

Edit `.env` with your local configuration:

```env
# Database
DATABASE_URL="postgresql://postgres:postgres@localhost:5433/factory_egypt"

# JWT (generate a secure random string)
JWT_SECRET="your-local-dev-secret-key-change-in-production"
JWT_EXPIRES_IN="7d"

# App URLs (local development)
NEXT_PUBLIC_API_URL="http://localhost:3001"
NEXT_PUBLIC_WEB_URL="http://localhost:3000"
NEXT_PUBLIC_ADMIN_URL="http://localhost:3002"
```

### 4. Set Up Database

```bash
# Create database (if not exists)
createdb factory_egypt

# Run migrations
pnpm db:migrate

# Generate Prisma client
pnpm db:generate

# Seed initial data
pnpm db:seed
```

### 5. Start Development Servers

```bash
# Start all apps (web, admin, api)
pnpm dev
```

Or start individually:

```bash
# Terminal 1 - API
pnpm dev --filter=api

# Terminal 2 - Public website
pnpm dev --filter=web

# Terminal 3 - Admin dashboard
pnpm dev --filter=admin
```

### 6. Access Applications

| Application     | URL                       | Credentials                 |
| --------------- | ------------------------- | --------------------------- |
| Public Website  | http://localhost:3000     | N/A                         |
| Admin Dashboard | http://localhost:3002     | admin@admin.com / Admin123! |
| API             | http://localhost:3001     | N/A                         |
| API Docs        | http://localhost:3001/api | N/A                         |

---

## Project Structure

```
factory-egypt/
├── apps/
│   ├── web/          # Next.js public website (port 3000)
│   ├── admin/        # Next.js admin dashboard (port 3002)
│   └── api/          # NestJS backend API (port 3001)
├── packages/
│   ├── ui/           # Shared UI components
│   ├── types/        # Shared TypeScript types
│   ├── utils/        # Shared utilities
│   ├── config/       # Shared configs (ESLint, TS, Tailwind)
│   └── database/     # Prisma schema and migrations
├── docker/           # Docker configurations
├── docs/             # Documentation
└── specs/            # Feature specifications
```

---

## Common Commands

### Development

```bash
# Start all apps
pnpm dev

# Start specific app
pnpm dev --filter=web
pnpm dev --filter=admin
pnpm dev --filter=api

# Build all apps
pnpm build

# Build specific app
pnpm build --filter=web
```

### Database

```bash
# Generate Prisma client after schema changes
pnpm db:generate

# Create new migration
pnpm db:migrate:dev --name your_migration_name

# Apply migrations (production)
pnpm db:migrate

# Reset database (drops and recreates)
pnpm db:reset

# Seed database
pnpm db:seed

# Open Prisma Studio (database GUI)
pnpm db:studio
```

### Code Quality

```bash
# Lint all packages
pnpm lint

# Fix lint issues
pnpm lint:fix

# Format code
pnpm format

# Type check
pnpm typecheck

# Run tests
pnpm test

# Run tests in watch mode
pnpm test:watch
```

---

## Development Workflow

### 1. Creating a New Feature

```bash
# Create feature branch
git checkout -b feature/your-feature-name

# Make changes...

# Run lint and tests before committing
pnpm lint
pnpm test

# Commit with conventional commits
git commit -m "feat: add your feature description"

# Push and create PR
git push origin feature/your-feature-name
```

### 2. Adding a New API Endpoint

1. Create/update module in `apps/api/src/modules/`
2. Add route to controller
3. Add types to `packages/types/`
4. Update OpenAPI spec if needed
5. Add tests

### 3. Adding a New Page (Public Website)

1. Create page in `apps/web/app/`
2. Create components in `apps/web/components/`
3. Add API calls in `apps/web/lib/api.ts`
4. Update sitemap if needed

### 4. Adding a New Admin Feature

1. Create page in `apps/admin/app/(dashboard)/`
2. Create form components
3. Connect to API
4. Add to sidebar navigation

---

## Database Schema Changes

When modifying the Prisma schema:

```bash
# 1. Edit packages/database/prisma/schema.prisma

# 2. Create migration
pnpm db:migrate:dev --name describe_your_change

# 3. Generate client
pnpm db:generate

# 4. Update types if needed
# packages/types/src/entities/
```

---

## Environment Variables

### Required for Development

| Variable              | Description                  | Example                 |
| --------------------- | ---------------------------- | ----------------------- |
| `DATABASE_URL`        | PostgreSQL connection string | `postgresql://...`      |
| `JWT_SECRET`          | Secret for JWT tokens        | Random 32+ chars        |
| `NEXT_PUBLIC_API_URL` | API base URL                 | `http://localhost:3001` |

### Optional (for full features)

| Variable                          | Description         | Default           |
| --------------------------------- | ------------------- | ----------------- |
| `SENDGRID_API_KEY`                | For email sending   | Mock in dev       |
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | For maps            | Shows placeholder |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID`   | For analytics       | Disabled          |
| `RECAPTCHA_SECRET_KEY`            | For form protection | Disabled          |

---

## Troubleshooting

### Port Already in Use

```bash
# Find process using port
lsof -i :3000

# Kill process
kill -9 <PID>
```

### Database Connection Failed

```bash
# Check PostgreSQL is running
pg_isready

# Start PostgreSQL (macOS with Homebrew)
brew services start postgresql

# Check connection
psql -d factory_egypt -c "SELECT 1"
```

### Prisma Client Not Found

```bash
# Regenerate client
pnpm db:generate

# Clear node_modules and reinstall
rm -rf node_modules
pnpm install
pnpm db:generate
```

### Build Errors After Pull

```bash
# Clean and reinstall
pnpm clean
pnpm install
pnpm db:generate
pnpm build
```

---

## Docker Development (Alternative)

If you prefer Docker:

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

---

## Useful Resources

- [Next.js App Router Docs](https://nextjs.org/docs/app)
- [NestJS Documentation](https://docs.nestjs.com/)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Turborepo](https://turbo.build/repo/docs)

---

## Need Help?

1. Check the `docs/` folder for detailed documentation
2. Review existing code for patterns
3. Check GitHub issues for known problems
4. Ask in team Slack channel
