import { Request, Response } from "express";
import { pinoLogger } from "../../utils/pino.logger";
import User from "./user.model";
import httpStatus from "http-status";
import { userService } from "./user.service";

const createUser = async (req: Request, res: Response) => {
  try {
    const user = await userService.createUserService(req.body);
    res.status(httpStatus.CREATED).json({
      message: "User created Successfully!",
      user,
    });
  } catch (error: any) {
    pinoLogger.error(error);
    res.status(httpStatus.BAD_REQUEST).json({
      message: `Something went wrong ${error.message}`,
      error,
    });
  }
};


export const userControllers = {
  createUser,
};
