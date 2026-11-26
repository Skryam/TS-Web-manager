"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPrisma = void 0;
require("dotenv/config");
const adapter_pg_1 = require("@prisma/adapter-pg");
const client_1 = require("../generated/prisma/client");
let prisma;
const adapter = new adapter_pg_1.PrismaPg({ connectionString: process.env.DATABASE_URL });
const getPrisma = () => {
    if (!prisma) {
        prisma = new client_1.PrismaClient({
            adapter,
        });
    }
    return prisma;
};
exports.getPrisma = getPrisma;
//# sourceMappingURL=prisma.js.map