"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.taskResolver = void 0;
const UnauthorizedError_1 = require("../../exceptions/graphql/UnauthorizedError");
const tasks_1 = require("./schemas/tasks");
exports.taskResolver = {
    Query: {
        getTasks: async (_, { filter }, { prisma, user }) => {
            if (!user) {
                throw new UnauthorizedError_1.UnauthorizedError();
            }
            const where = {};
            if (filter?.statusId) {
                where.statusId = Number(filter.statusId);
            }
            if (filter?.executorId) {
                where.executorId = Number(filter.executorId);
            }
            if (filter?.isCreatorOnly) {
                where.creatorId = Number(user.id);
            }
            if (filter?.labelId) {
                where.labels = { some: { label: { id: {
                                in: filter.labelId.map(Number),
                            } } } };
            }
            ;
            const tasks = await prisma.task.findMany({
                where,
                include: {
                    status: true,
                    creator: true,
                    executor: true,
                    labels: { include: { label: true } },
                },
            });
            return tasks.map((task) => ({
                ...task,
                labels: task.labels.map((tl) => tl.label),
            }));
        },
        getTask: async (_, { id }, { prisma, user }) => {
            if (!user) {
                throw new UnauthorizedError_1.UnauthorizedError();
            }
            const task = await prisma.task.findUnique({
                where: { id: Number(id) },
                include: {
                    status: true,
                    creator: true,
                    executor: true,
                    labels: { include: { label: true } },
                },
            });
            if (!task) {
                return null;
            }
            return ({
                ...task,
                labels: task.labels.map((tl) => tl.label),
            });
        },
    },
    Mutation: {
        createTask: async (_, { data }, { prisma, user }) => {
            if (!user) {
                throw new UnauthorizedError_1.UnauthorizedError();
            }
            const validated = tasks_1.createTaskSchema.parse(data);
            const { labels, ...taskFields } = validated;
            const createData = {
                ...taskFields,
                creatorId: user.id,
            };
            if (labels?.length) {
                createData.labels = {
                    create: labels.map(id => ({ labelId: Number(id) })),
                };
            }
            return prisma.task.create({ data: createData });
        },
        updateTask: async (_, { id, data }, { prisma, user }) => {
            if (!user) {
                throw new UnauthorizedError_1.UnauthorizedError();
            }
            const validated = tasks_1.createTaskSchema.parse(data);
            const { labels, ...taskFields } = validated;
            const updateData = { ...taskFields };
            updateData.labels = { deleteMany: {} };
            if (labels?.length) {
                updateData.labels = {
                    create: labels.map(id => ({ labelId: Number(id) })),
                };
            }
            return await prisma.task.update({
                where: { id: Number(id) },
                data: updateData,
            });
        },
        deleteTask: async (_, { id }, { prisma, user }) => {
            if (!user) {
                throw new UnauthorizedError_1.UnauthorizedError();
            }
            return prisma.task.delete({
                where: { id: Number(id) },
            });
        },
    },
};
//# sourceMappingURL=tasks.js.map