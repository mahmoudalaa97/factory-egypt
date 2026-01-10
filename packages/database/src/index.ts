import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

export { PrismaClient };

// Export models for type safety
export type {
  User,
  Service,
  Project,
  ContactSubmission,
  Media,
  PageContent,
  Milestone,
  Client,
  SeoSettings,
  UserRole,
  Status,
  SubmissionStatus,
} from "@prisma/client";

// Note: PrismaService should be created in the API package
// to avoid circular dependencies with @nestjs/common
