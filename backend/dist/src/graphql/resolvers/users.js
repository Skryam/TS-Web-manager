"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userResolver = void 0;
const UnauthorizedError_1 = require("../../exceptions/graphql/UnauthorizedError");
const ForbiddenError_1 = require("../../exceptions/graphql/ForbiddenError");
const users_1 = require("./schemas/users");
exports.userResolver = {
    Query: {
        getUsers: (_, __, { prisma }) => prisma.user.findMany(),
        getUser: (_, { id }, { prisma }) => prisma.user.findUnique({ where: { id: Number(id) } }),
        me: (_, __, { user }) => {
            return user;
        },
    },
    Mutation: {
        updateUser: async (_, { id, data }, { prisma, user }) => {
            if (!user) {
                throw new UnauthorizedError_1.UnauthorizedError();
            }
            if (Number(id) !== Number(user.id)) {
                throw new ForbiddenError_1.ForbiddenError();
            }
            const validated = users_1.updateUserSchema.parse(data);
            return prisma.user.update({
                where: { id: Number(id) },
                data: validated,
            });
        },
        deleteUser: async (_, { id }, { prisma, user }) => {
            if (!user) {
                throw new UnauthorizedError_1.UnauthorizedError();
            }
            if (Number(id) !== Number(user.id)) {
                throw new ForbiddenError_1.ForbiddenError();
            }
            return prisma.user.delete({
                where: { id: Number(id) },
            });
        },
    },
};
//# sourceMappingURL=users.js.map