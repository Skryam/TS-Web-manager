"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express5_1 = require("@as-integrations/express5");
const prisma_1 = require("../../lib/prisma");
const prisma = (0, prisma_1.getPrisma)();
exports.default = (app, server) => {
    app.use('/graphql', (0, express5_1.expressMiddleware)(server, {
        context: async ({ req }) => {
            return {
                prisma,
                user: req.user || null,
            };
        },
    }));
};
//# sourceMappingURL=setupGraphql.js.map