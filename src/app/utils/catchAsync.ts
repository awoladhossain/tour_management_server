import { NextFunction, Request, Response } from "express";
import { pinoLogger } from "./pino.logger";
type AsyncHandler = (
  req: Request,
  res: Response,
  next: NextFunction,
) => Promise<void>;

const catchAsync =
  (fn: AsyncHandler) => (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch((err: any) => {
      pinoLogger.error(err);
      next(err);
    });
  };


  export default catchAsync;