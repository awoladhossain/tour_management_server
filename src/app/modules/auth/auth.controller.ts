import catchAsync from "../../utils/catchAsync";
import { Request, Response } from "express";
import { AuthService } from "./auth.service";
import sendResponse from "../../utils/sendResponse";
import httpStatus from "http-status";

const credentialLogin = catchAsync(async (req: Request, res: Response) => {
  const result = await AuthService.credentialLoginService(req.body);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    message: "User Login Successfull",
    data: result,
  });
});

export const AuthControllers = {
  credentialLogin,
};
