"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotFoundError = void 0;
const graphql_1 = require("graphql");
const AppErrorCodes_1 = require("../../enums/AppErrorCodes");
class NotFoundError extends graphql_1.GraphQLError {
    constructor() {
        super(AppErrorCodes_1.AppErrorCodes.NOT_FOUND);
    }
}
exports.NotFoundError = NotFoundError;
//# sourceMappingURL=NotFoundError.js.map