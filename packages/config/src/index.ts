// Shared configurations for Factory Egypt

export const appConfig = {
  name: "Factory Egypt",
  version: "1.0.0",
  description: "Supplies & Industrial Services",
} as const;

export const envConfig = {
  nodeEnv: process.env.NODE_ENV || "development",
  isProduction: process.env.NODE_ENV === "production",
  isDevelopment: process.env.NODE_ENV === "development",
} as const;

export const apiConfig = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001",
  timeout: 10000,
  retryAttempts: 3,
} as const;

export const databaseConfig = {
  url: process.env.DATABASE_URL!,
  maxConnections: 10,
} as const;

export const fileConfig = {
  maxFileSize: 10 * 1024 * 1024, // 10MB
  allowedTypes: [
    "image/jpeg",
    "image/png",
    "image/webp",
    "image/gif",
    "application/pdf",
  ],
  uploadPath: process.env.UPLOAD_DIR || "./uploads",
} as const;
