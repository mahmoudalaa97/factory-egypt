#!/bin/bash

echo "🗄️  Factory Egypt - Database Setup Script"
echo "=========================================="
echo ""

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL is not installed"
    echo ""
    echo "Please install PostgreSQL first:"
    echo "  brew install postgresql@15"
    echo "  brew services start postgresql@15"
    echo ""
    exit 1
fi

echo "✅ PostgreSQL is installed"
psql --version
echo ""

# Set database credentials
DB_NAME="factory_egypt"
DB_USER="postgres"
DB_PASSWORD="${POSTGRES_PASSWORD:-password}"
DB_HOST="localhost"
DB_PORT="${POSTGRES_PORT:-5432}"

echo "📝 Database Configuration:"
echo "  Host: $DB_HOST"
echo "  Port: $DB_PORT"
echo "  Database: $DB_NAME"
echo "  User: $DB_USER"
echo ""

# Create database
echo "🔨 Creating database..."
createdb -U $DB_USER $DB_NAME 2>/dev/null && echo "✅ Database created" || echo "ℹ️  Database already exists"
echo ""

# Update .env files
DATABASE_URL="postgresql://$DB_USER:$DB_PASSWORD@$DB_HOST:$DB_PORT/$DB_NAME?schema=public"

echo "📄 Updating .env files..."
echo "DATABASE_URL=\"$DATABASE_URL\"" > packages/database/.env
sed -i.bak "s|DATABASE_URL=.*|DATABASE_URL=\"$DATABASE_URL\"|" apps/api/.env
echo "✅ Environment files updated"
echo ""

# Run migrations
echo "🔄 Running Prisma migrations..."
cd packages/database
pnpm db:push
echo ""

# Seed database
echo "🌱 Seeding database..."
pnpm db:seed
echo ""

echo "✅ Database setup complete!"
echo ""
echo "Next steps:"
echo "  1. Start API: pnpm --filter @factory-egypt/api start:dev"
echo "  2. Start Web: pnpm --filter @factory-egypt/web dev"
