import { NextFunction, Request, Response } from "express";
import { pinoLogger } from "../../utils/pino.logger";
import httpStatus from "http-status";
import { userService } from "./user.service";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { verifyToken } from "../../utils/jwtHelper";
import { envVariable } from "../../config/config";
import { JwtPayload } from "jsonwebtoken";

const createUser = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const user = await userService.createUserService(req.body);
    // res.status(httpStatus.CREATED).json({
    //   message: "User created Successfully!",
    //   user,
    // });

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.CREATED,
      message: "User Created Successfully",
      data: user,
    });
  },
);

const getAllUser = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const result = await userService.getAllUserService();
    // res.status(httpStatus.OK).json({
    //   success: true,
    //   message: "All User Retrived",
    //   user,
    // });

    sendResponse(res, {
      success: true,
      statusCode: httpStatus.OK,
      message: "All User Retrived",
      data: result.data,
      meta: result.meta,
    });
  },
);

const updateUser = catchAsync(async (req, res) => {
  const userId = req.params.id;
  // const token = req.headers.authorization;
  // const verifiedToken = verifyToken(
  //   token as string,
  //   envVariable.JWT_SECRET_ACCESS,
  // ) as JwtPayload;

  const verifiedToken = req.user;
  const payload = req.body;
  const result = await userService.updateUserService(
    userId as string,
    payload,
    verifiedToken,
  );

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "User updated Successfully",
    data: result,
  });
});

export const userControllers = {
  createUser,
  getAllUser,
  updateUser,
};
