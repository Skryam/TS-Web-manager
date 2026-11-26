"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RestException = void 0;
class RestException extends Error {
    code;
    httpCode;
    constructor(code, httpCode) {
        super(`Rest exception occured with code ${code} and httpCode ${httpCode}`);
        this.code = code;
        this.httpCode = httpCode;
    }
}
exports.RestException = RestException;
//# sourceMappingURL=RestException.js.map