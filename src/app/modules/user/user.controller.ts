import { NextFunction, Request, Response } from "express";
import { pinoLogger } from "../../utils/pino.logger";
import User from "./user.model";
import httpStatus from "http-status";
import { userService } from "./user.service";

const createUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await userService.createUserService(req.body);
    res.status(httpStatus.CREATED).json({
      message: "User created Successfully!",
      user,
    });
  } catch (error: any) {
    pinoLogger.error(error);

    // if (error.code === 11000) {
    //   return res.status(httpStatus.CONFLICT).json({
    //     message: "Email already exists",
    //   });
    // }

    // res.status(httpStatus.BAD_REQUEST).json({
    //   message: `Something went wrong ${error.message}`,
    //   error,
    // });
    next(error);
  }
};

export const userControllers = {
  createUser,
};
