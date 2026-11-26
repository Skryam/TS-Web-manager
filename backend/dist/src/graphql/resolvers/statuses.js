"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.statusResolver = void 0;
const AlreadyExistsError_1 = require("../../exceptions/graphql/AlreadyExistsError");
const UnauthorizedError_1 = require("../../exceptions/graphql/UnauthorizedError");
const statuses_1 = require("./schemas/statuses");
exports.statusResolver = {
    Query: {
        getStatuses: (_, __, { prisma, user }) => {
            if (!user) {
                throw new UnauthorizedError_1.UnauthorizedError();
            }
            return prisma.status.findMany();
        },
        getStatus: (_, { id }, { prisma, user }) => {
            if (!user) {
                throw new UnauthorizedError_1.UnauthorizedError();
            }
            return prisma.status.findUnique({ where: { id: Number(id) } });
        },
    },
    Mutation: {
        createStatus: async (_, { data }, { prisma, user }) => {
            if (!user) {
                throw new UnauthorizedError_1.UnauthorizedError();
            }
            const validated = statuses_1.createStatusSchema.parse(data);
            const existing = await prisma.status.findUnique({
                where: { name: validated.name },
            });
            if (existing) {
                throw new AlreadyExistsError_1.AlreadyExistsError();
            }
            return await prisma.status.create({
                data: validated,
                include: { tasksWithStatus: true },
            });
        },
        updateStatus: async (_, { id, data }, { prisma, user }) => {
            if (!user) {
                throw new UnauthorizedError_1.UnauthorizedError();
            }
            const validated = statuses_1.updateStatusSchema.parse(data);
            return await prisma.status.update({
                where: { id: Number(id) },
                data: validated,
            });
        },
        deleteStatus: async (_, { id }, { prisma, user }) => {
            if (!user) {
                throw new UnauthorizedError_1.UnauthorizedError();
            }
            return prisma.status.delete({
                where: { id: Number(id) },
            });
        },
    },
};
//# sourceMappingURL=statuses.js.map