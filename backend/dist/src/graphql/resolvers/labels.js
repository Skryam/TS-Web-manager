"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.labelResolver = void 0;
const AlreadyExistsError_1 = require("../../exceptions/graphql/AlreadyExistsError");
const UnauthorizedError_1 = require("../../exceptions/graphql/UnauthorizedError");
const labels_1 = require("./schemas/labels");
exports.labelResolver = {
    Query: {
        getLabels: (_, __, { prisma, user }) => {
            if (!user) {
                throw new UnauthorizedError_1.UnauthorizedError();
            }
            return prisma.label.findMany();
        },
        getLabel: (_, { id }, { prisma, user }) => {
            if (!user) {
                throw new UnauthorizedError_1.UnauthorizedError();
            }
            return prisma.label.findUnique({ where: { id: Number(id) } });
        },
    },
    Mutation: {
        createLabel: async (_, { data }, { prisma, user }) => {
            if (!user) {
                throw new UnauthorizedError_1.UnauthorizedError();
            }
            const validated = labels_1.createLabelSchema.parse(data);
            const existing = await prisma.label.findUnique({
                where: { name: validated.name },
            });
            if (existing) {
                throw new AlreadyExistsError_1.AlreadyExistsError();
            }
            return await prisma.label.create({
                data: validated,
            });
        },
        updateLabel: async (_, { id, data }, { prisma, user }) => {
            if (!user) {
                throw new UnauthorizedError_1.UnauthorizedError();
            }
            const validated = labels_1.updateLabelSchema.parse(data);
            return await prisma.label.update({
                where: { id: Number(id) },
                data: validated,
            });
        },
        deleteLabel: async (_, { id }, { prisma, user }) => {
            if (!user) {
                throw new UnauthorizedError_1.UnauthorizedError();
            }
            return prisma.label.delete({
                where: { id: Number(id) },
            });
        },
    },
};
//# sourceMappingURL=labels.js.map