import { NextFunction, Request, RequestHandler, Response } from 'express';
type AsyncHandler = (req: Request, res: Response, next: NextFunction) => Promise<any>;
export declare const asyncHandler: (fn: AsyncHandler) => RequestHandler;
export {};
