import { Request, Response } from "express";
import { pinoLogger } from "../../utils/pino.logger";
import User from "./user.model";
import httpStatus from "http-status";

const createUser = async (req: Request, res: Response) => {
  try {
    const { email, name } = req.body;
    const user = await User.create({
      name,
      email,
    });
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
