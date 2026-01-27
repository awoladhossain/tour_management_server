import AppError from "../../errors/AppError";
import { IUser } from "../user/user.interface";
import httpStatus from "http-status";
import User from "../user/user.model";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { generateToken } from "../../utils/jwtHelper";
import { envVariable } from "../../config/config";

const credentialLoginService = async (payload: Partial<IUser>) => {
  const { email, password } = payload;

  if (!email) {
    throw new AppError(httpStatus.BAD_REQUEST, "Email is required");
  }

  if (!password) {
    throw new AppError(httpStatus.BAD_REQUEST, "Password is required");
  }
  const isUserExist = await User.findOne({ email });
  if (!isUserExist) {
    throw new AppError(httpStatus.BAD_REQUEST, "User Email Does not Exist");
  }

  const isPasswordMatched = await bcrypt.compare(
    password as string,
    isUserExist.password as string,
  );
  if (!isPasswordMatched) {
    throw new AppError(httpStatus.BAD_REQUEST, "User Password Does not Match");
  }

  const jwtPayload = {
    userId: isUserExist._id,
    email: isUserExist.email,
    role: isUserExist.role,
  };

  // const accessToken = jwt.sign(jwtPayload, "secrate", {
  //   expiresIn: "1d",
  // });

  const accessToken = generateToken(
    jwtPayload,
    envVariable.JWT_SECRET_ACCESS,
    envVariable.JWT_SECRET_EXPIRES,
  );

  return {
    accessToken,
  };
};

export const AuthService = {
  credentialLoginService,
};
