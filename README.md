# Factory Egypt - Corporate Website with CMS

A modern, full-stack corporate website with content management system built with Next.js, NestJS, and PostgreSQL.

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- PNPM 8+
- PostgreSQL 15+

### Installation

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Setup PostgreSQL:**

   **Option A - Using Homebrew (macOS):**
   ```bash
   # Install PostgreSQL
   brew install postgresql@15
   
   # Start PostgreSQL service
   brew services start postgresql@15
   
   # Create database
   createdb factory_egypt
   ```

   **Option B - Using Docker:**
   ```bash
   docker run --name factory-egypt-db \
     -e POSTGRES_PASSWORD=password \
     -e POSTGRES_DB=factory_egypt \
     -p 5432:5432 \
     -d postgres:15
   ```

3. **Configure environment variables:**

   Update database credentials in:
   - `packages/database/.env`
   - `apps/api/.env`

   Default connection string:
   ```
   DATABASE_URL="postgresql://postgres:password@localhost:5432/factory_egypt?schema=public"
   ```

4. **Setup database:**
   ```bash
   # Generate Prisma client
   pnpm --filter @factory-egypt/database db:generate
   
   # Push schema to database
   pnpm --filter @factory-egypt/database db:push
   
   # Seed initial data
   pnpm --filter @factory-egypt/database db:seed
   ```

5. **Start development servers:**

   In separate terminals:
   
   **Terminal 1 - API Server:**
   ```bash
   pnpm --filter @factory-egypt/api start:dev
   ```
   
   **Terminal 2 - Web Server:**
   ```bash
   pnpm --filter @factory-egypt/web dev
   ```

## 📦 Project Structure

```
factory_egypt/
├── apps/
│   ├── api/          # NestJS REST API
│   └── web/          # Next.js public website
├── packages/
│   ├── database/     # Prisma schema & migrations
│   ├── types/        # Shared TypeScript types
│   ├── ui/           # Shared UI components
│   ├── utils/        # Shared utilities
│   └── config/       # Shared configurations
└── specs/            # Project specifications
```

## 🌐 URLs

- **Web (Public)**: http://localhost:3000
- **API**: http://localhost:3001
- **API Docs**: http://localhost:3001/api

## 🔑 Default Credentials

After seeding, login with:
- Email: `admin@admin.com`
- Password: `Admin123!`

## 📚 Available Scripts

### Root Commands
```bash
pnpm dev              # Start all apps in development
pnpm build            # Build all packages and apps
pnpm lint             # Lint all packages
pnpm clean            # Clean all build outputs
```

### API Commands
```bash
pnpm --filter @factory-egypt/api start:dev    # Start API in watch mode
pnpm --filter @factory-egypt/api build        # Build API
pnpm --filter @factory-egypt/api test         # Run tests
```

### Web Commands
```bash
pnpm --filter @factory-egypt/web dev          # Start Next.js dev server
pnpm --filter @factory-egypt/web build        # Build for production
pnpm --filter @factory-egypt/web start        # Start production server
```

### Database Commands
```bash
pnpm --filter @factory-egypt/database db:generate    # Generate Prisma client
pnpm --filter @factory-egypt/database db:push        # Push schema to database
pnpm --filter @factory-egypt/database db:migrate     # Create migration
pnpm --filter @factory-egypt/database db:seed        # Seed database
pnpm --filter @factory-egypt/database db:studio      # Open Prisma Studio
pnpm --filter @factory-egypt/database db:reset       # Reset database
```

## 🛠️ Tech Stack

### Backend
- **Framework**: NestJS 10
- **Database**: PostgreSQL 15 + Prisma ORM 5
- **Authentication**: JWT + Passport
- **Validation**: class-validator
- **File Upload**: Multer + Sharp
- **API Docs**: Swagger/OpenAPI

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS 3
- **UI Components**: Radix UI
- **Forms**: React Hook Form
- **HTTP Client**: Axios

### DevOps
- **Monorepo**: Turborepo
- **Package Manager**: PNPM
- **Version Control**: Git
- **CI/CD**: GitHub Actions (planned)

## 🔧 Configuration

### Environment Variables

**API (.env):**
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - JWT signing secret
- `PORT_API` - API server port (default: 3001)
- `SENDGRID_API_KEY` - Email service API key

**Web (.env.local):**
- `NEXT_PUBLIC_API_URL` - API endpoint URL
- `NEXT_PUBLIC_GA_ID` - Google Analytics ID
- `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` - reCAPTCHA site key

## 📝 Development Workflow

1. Create feature branch from `main`
2. Make changes and test locally
3. Run linting: `pnpm lint`
4. Commit changes with descriptive message
5. Push and create pull request

## 🐛 Troubleshooting

### Database Connection Issues

1. **Check PostgreSQL is running:**
   ```bash
   brew services list | grep postgresql
   # or
   docker ps | grep postgres
   ```

2. **Test connection:**
   ```bash
   psql -U postgres -d factory_egypt
   ```

3. **Update credentials in .env files**

### Build Errors

1. **Clean and reinstall:**
   ```bash
   pnpm clean
   rm -rf node_modules
   pnpm install
   ```

2. **Regenerate Prisma client:**
   ```bash
   pnpm --filter @factory-egypt/database db:generate
   ```

## 📄 License

Private - All rights reserved

## 👥 Team

Factory Egypt Development Team

## 📞 Support

For issues or questions, contact: dev@factory-egypt.com
