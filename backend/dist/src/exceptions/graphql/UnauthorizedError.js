"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UnauthorizedError = void 0;
const graphql_1 = require("graphql");
const AppErrorCodes_1 = require("../../enums/AppErrorCodes");
class UnauthorizedError extends graphql_1.GraphQLError {
    constructor() {
        super(AppErrorCodes_1.AppErrorCodes.ALREADY_EXISTS);
    }
}
exports.UnauthorizedError = UnauthorizedError;
//# sourceMappingURL=UnauthorizedError.js.map