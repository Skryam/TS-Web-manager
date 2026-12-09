import { GraphQLError, GraphQLFormattedError } from 'graphql';

import { Prisma } from '../../../generated/prisma/client';
import { mapPrismaError } from '../../utils/mapPrismaError';
import { InternalError } from '../../exceptions/graphql/InternalError';
import { AppErrorCodes } from '../../enums/AppErrorCodes';
import { PrismaValidationError } from '../../exceptions/graphql/PrismaValidationError';

const APP_ERROR_CODES = new Set<string>(Object.values(AppErrorCodes));

export const formatServerError = (_: GraphQLFormattedError, rawError: unknown) => {
  if (rawError instanceof GraphQLError && APP_ERROR_CODES.has(rawError.message)) {
    return rawError;
  }

  const original =
    rawError instanceof GraphQLError ? rawError.originalError : rawError;

  if (original instanceof Prisma.PrismaClientKnownRequestError) {
    return mapPrismaError(original);
  }

  if (original instanceof Prisma.PrismaClientValidationError) {
    return new PrismaValidationError();
  }

  console.error('[UNHANDLED]', original);
  return new InternalError();
};