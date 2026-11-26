"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ValidationError = void 0;
const AppErrorCodes_1 = require("../../enums/AppErrorCodes");
const RestException_1 = require("./RestException");
class ValidationError extends RestException_1.RestException {
    constructor() {
        super(AppErrorCodes_1.AppErrorCodes.VALIDATION_ERROR, 400);
    }
}
exports.ValidationError = ValidationError;
//# sourceMappingURL=ValidationError.js.map