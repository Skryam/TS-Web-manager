import { AppErrorCodes } from '../../enums/AppErrorCodes';
export declare class RestException extends Error {
    code: AppErrorCodes;
    httpCode: number;
    constructor(code: AppErrorCodes, httpCode: number);
}
