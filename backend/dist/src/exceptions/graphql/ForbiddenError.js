"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ForbiddenError = void 0;
const graphql_1 = require("graphql");
const AppErrorCodes_1 = require("../../enums/AppErrorCodes");
class ForbiddenError extends graphql_1.GraphQLError {
    constructor() {
        super(AppErrorCodes_1.AppErrorCodes.FORBIDDEN);
    }
}
exports.ForbiddenError = ForbiddenError;
//# sourceMappingURL=ForbiddenError.js.map