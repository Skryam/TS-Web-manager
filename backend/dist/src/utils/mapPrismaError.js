"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mapPrismaError = void 0;
const InternalError_1 = require("../exceptions/graphql/InternalError");
const AlreadyExistsError_1 = require("../exceptions/graphql/AlreadyExistsError");
const NotFoundError_1 = require("../exceptions/graphql/NotFoundError");
const PrismaErrorCodes_1 = require("../enums/PrismaErrorCodes");
const PRISMA_ERROR_MAP = {
    [PrismaErrorCodes_1.PrismaErrorCodes.ALREADY_EXISTS]: AlreadyExistsError_1.AlreadyExistsError,
    [PrismaErrorCodes_1.PrismaErrorCodes.NOT_FOUND]: NotFoundError_1.NotFoundError,
};
const mapPrismaError = (err) => {
    const ErrorClass = PRISMA_ERROR_MAP[err.code];
    if (ErrorClass) {
        return new ErrorClass();
    }
    console.error(err);
    return new InternalError_1.InternalError();
};
exports.mapPrismaError = mapPrismaError;
//# sourceMappingURL=mapPrismaError.js.map