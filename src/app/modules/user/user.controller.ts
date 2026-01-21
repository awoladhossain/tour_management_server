import { NextFunction, Request, Response } from "express";
import { pinoLogger } from "../../utils/pino.logger";
import httpStatus from "http-status";
import { userService } from "./user.service";
import catchAsync from "../../utils/catchAsync";

const createUser = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = await userService.createUserService(req.body);
    res.status(httpStatus.CREATED).json({
      message: "User created Successfully!",
      user,
    });
  },
);

const getAllUser = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = await userService.getAllUserService();
    res.status(httpStatus.OK).json({
      success: true,
      message: "All User Retrived",
      user,
    });
  },
);

export const userControllers = {
  createUser,
  getAllUser,
};
