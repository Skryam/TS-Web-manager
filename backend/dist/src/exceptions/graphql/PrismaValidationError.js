"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PrismaValidationError = void 0;
const graphql_1 = require("graphql");
const AppErrorCodes_1 = require("../../enums/AppErrorCodes");
class PrismaValidationError extends graphql_1.GraphQLError {
    constructor() {
        super(AppErrorCodes_1.AppErrorCodes.PRISMA_VALIDATION_ERROR);
    }
}
exports.PrismaValidationError = PrismaValidationError;
//# sourceMappingURL=PrismaValidationError.js.map