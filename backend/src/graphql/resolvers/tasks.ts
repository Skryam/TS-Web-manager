import { DefaultArgs, Resolvers } from '../resolversTypes';
import { UnauthorizedError } from '../../exceptions/graphql/UnauthorizedError';
import { Prisma } from '../../../generated/prisma';
import { TaskFilters } from '../../types/TaskFilters';

import { CreateTaskInput, createTaskSchema, UpdateTaskInput } from './schemas/tasks';

export const taskResolver: Resolvers = {
  Query: {
    getTasks: async (_, { filter }: { filter?: TaskFilters | null }, { prisma, user }) => {
      if (!user) {
        throw new UnauthorizedError();
      }

      const where: Prisma.TaskWhereInput = {};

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
        }}}};
      };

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
    getTask: async (_, { id }: DefaultArgs, { prisma, user }) => {
      if (!user) {
        throw new UnauthorizedError();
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
    createTask: async (_, { data }: DefaultArgs<CreateTaskInput>, { prisma, user }) => {
      if (!user) {
        throw new UnauthorizedError();
      }
      const validated = createTaskSchema.parse(data);
      const { labels, ...taskFields } = validated;
      const createData: Prisma.TaskCreateArgs['data'] = {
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
    updateTask: async (_, { id, data }: DefaultArgs<UpdateTaskInput>, { prisma, user }) => {
      if (!user) {
        throw new UnauthorizedError();
      }

      const validated = createTaskSchema.parse(data);
      const { labels, ...taskFields } = validated;
      const updateData: Prisma.TaskUpdateArgs['data'] = { ...taskFields };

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
    deleteTask: async (_, { id }: DefaultArgs, { prisma, user }) => {
      if (!user) {
        throw new UnauthorizedError();
      }

      return prisma.task.delete({
        where: { id: Number(id) },
      });
    },
  },
};