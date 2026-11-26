"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InvalidCurrentPassword = void 0;
const AppErrorCodes_1 = require("../../enums/AppErrorCodes");
const RestException_1 = require("./RestException");
class InvalidCurrentPassword extends RestException_1.RestException {
    constructor() {
        super(AppErrorCodes_1.AppErrorCodes.INVALID_CURRENT_PASSWORD, 422);
    }
}
exports.InvalidCurrentPassword = InvalidCurrentPassword;
//# sourceMappingURL=InvalidCurrentPassword.js.map