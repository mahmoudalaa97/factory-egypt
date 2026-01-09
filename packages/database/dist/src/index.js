"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaService = exports.PrismaClient = exports.prisma = void 0;
const client_1 = require("@prisma/client");
Object.defineProperty(exports, "PrismaClient", { enumerable: true, get: function () { return client_1.PrismaClient; } });
const globalForPrisma = globalThis;
exports.prisma = globalForPrisma.prisma ?? new client_1.PrismaClient();
if (process.env.NODE_ENV !== 'production')
    globalForPrisma.prisma = exports.prisma;
var client_2 = require("@prisma/client");
Object.defineProperty(exports, "PrismaService", { enumerable: true, get: function () { return client_2.PrismaService; } });
//# sourceMappingURL=index.js.map