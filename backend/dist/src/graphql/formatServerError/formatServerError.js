"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.formatServerError = void 0;
const graphql_1 = require("graphql");
const client_1 = require("../../../generated/prisma/client");
const mapPrismaError_1 = require("../../utils/mapPrismaError");
const InternalError_1 = require("../../exceptions/graphql/InternalError");
const AppErrorCodes_1 = require("../../enums/AppErrorCodes");
const PrismaValidationError_1 = require("../../exceptions/graphql/PrismaValidationError");
const APP_ERROR_CODES = new Set(Object.values(AppErrorCodes_1.AppErrorCodes));
const formatServerError = (_, rawError) => {
    if (rawError instanceof graphql_1.GraphQLError && APP_ERROR_CODES.has(rawError.message)) {
        console.log('КАСТОМНАЯ ГРАФ');
        return rawError;
    }
    const original = rawError instanceof graphql_1.GraphQLError ? rawError.originalError : rawError;
    if (original instanceof client_1.Prisma.PrismaClientKnownRequestError) {
        console.log('PrismaClientKnownRequestError');
        return (0, mapPrismaError_1.mapPrismaError)(original);
    }
    if (original instanceof client_1.Prisma.PrismaClientValidationError) {
        console.log('PrismaClientValidationError');
        return new PrismaValidationError_1.PrismaValidationError();
    }
    console.error('[UNHANDLED]', original);
    return new InternalError_1.InternalError();
};
exports.formatServerError = formatServerError;
//# sourceMappingURL=formatServerError.js.map