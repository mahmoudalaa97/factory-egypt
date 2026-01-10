"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fileConfig = exports.databaseConfig = exports.apiConfig = exports.envConfig = exports.appConfig = void 0;
exports.appConfig = {
    name: "Factory Egypt",
    version: "1.0.0",
    description: "Supplies & Industrial Services",
};
exports.envConfig = {
    nodeEnv: process.env.NODE_ENV || "development",
    isProduction: process.env.NODE_ENV === "production",
    isDevelopment: process.env.NODE_ENV === "development",
};
exports.apiConfig = {
    baseUrl: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001",
    timeout: 10000,
    retryAttempts: 3,
};
exports.databaseConfig = {
    url: process.env.DATABASE_URL,
    maxConnections: 10,
};
exports.fileConfig = {
    maxFileSize: 10 * 1024 * 1024,
    allowedTypes: [
        "image/jpeg",
        "image/png",
        "image/webp",
        "image/gif",
        "application/pdf",
    ],
    uploadPath: process.env.UPLOAD_DIR || "./uploads",
};
//# sourceMappingURL=index.js.map