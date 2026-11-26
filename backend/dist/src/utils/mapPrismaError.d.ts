import { GraphQLError } from 'graphql';
import { Prisma } from '../../generated/prisma';
export declare const mapPrismaError: (err: Prisma.PrismaClientKnownRequestError) => GraphQLError;
