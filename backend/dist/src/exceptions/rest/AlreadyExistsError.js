"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AlreadyExistsError = void 0;
const AppErrorCodes_1 = require("../../enums/AppErrorCodes");
const RestException_1 = require("./RestException");
class AlreadyExistsError extends RestException_1.RestException {
    constructor() {
        super(AppErrorCodes_1.AppErrorCodes.ALREADY_EXISTS, 409);
    }
}
exports.AlreadyExistsError = AlreadyExistsError;
//# sourceMappingURL=AlreadyExistsError.js.map