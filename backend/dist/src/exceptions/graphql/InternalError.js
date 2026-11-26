"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InternalError = void 0;
const graphql_1 = require("graphql");
const AppErrorCodes_1 = require("../../enums/AppErrorCodes");
class InternalError extends graphql_1.GraphQLError {
    constructor() {
        super(AppErrorCodes_1.AppErrorCodes.INTERNAL_ERROR);
    }
}
exports.InternalError = InternalError;
//# sourceMappingURL=InternalError.js.map