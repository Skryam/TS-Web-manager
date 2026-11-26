"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotFoundError = void 0;
const AppErrorCodes_1 = require("../../enums/AppErrorCodes");
const RestException_1 = require("./RestException");
class NotFoundError extends RestException_1.RestException {
    constructor() {
        super(AppErrorCodes_1.AppErrorCodes.NOT_FOUND, 404);
    }
}
exports.NotFoundError = NotFoundError;
//# sourceMappingURL=NotFoundError.js.map