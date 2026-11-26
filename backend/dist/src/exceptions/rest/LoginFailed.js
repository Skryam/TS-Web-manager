"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoginFailed = void 0;
const AppErrorCodes_1 = require("../../enums/AppErrorCodes");
const RestException_1 = require("./RestException");
class LoginFailed extends RestException_1.RestException {
    constructor() {
        super(AppErrorCodes_1.AppErrorCodes.LOGIN_FAILED, 401);
    }
}
exports.LoginFailed = LoginFailed;
//# sourceMappingURL=LoginFailed.js.map