"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InternalError = void 0;
const AppErrorCodes_1 = require("../../enums/AppErrorCodes");
const RestException_1 = require("./RestException");
class InternalError extends RestException_1.RestException {
    constructor() {
        super(AppErrorCodes_1.AppErrorCodes.INTERNAL_ERROR, 500);
    }
}
exports.InternalError = InternalError;
//# sourceMappingURL=InternalError.js.map