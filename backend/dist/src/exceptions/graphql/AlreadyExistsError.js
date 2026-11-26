"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AlreadyExistsError = void 0;
const graphql_1 = require("graphql");
const AppErrorCodes_1 = require("../../enums/AppErrorCodes");
class AlreadyExistsError extends graphql_1.GraphQLError {
    constructor() {
        super(AppErrorCodes_1.AppErrorCodes.ALREADY_EXISTS);
    }
}
exports.AlreadyExistsError = AlreadyExistsError;
//# sourceMappingURL=AlreadyExistsError.js.map