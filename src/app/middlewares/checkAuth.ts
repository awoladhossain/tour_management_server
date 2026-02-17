import { NextFunction, Request, Response } from "express";
import AppError from "../errors/AppError";
import { verifyToken } from "../utils/jwtHelper";
import { envVariable } from "../config/config";
import { JwtPayload } from "jsonwebtoken";

export const checkAuth =
  (...authRoles: string[]) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const accessToken = req.headers.authorization;
      if (!accessToken) {
        throw new AppError(403, "No Token Receive");
      }
      const verifyTokenCheck = verifyToken(
        accessToken,
        envVariable.JWT_SECRET_ACCESS,
      ) as JwtPayload;
      if (!authRoles.includes(verifyTokenCheck.role)) {
        throw new AppError(403, "You are not permited to access token");
      }
      req.user = verifyTokenCheck
      next();
    } catch (error) {
      next(error);
    }
  };
