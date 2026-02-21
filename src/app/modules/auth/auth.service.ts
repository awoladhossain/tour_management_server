import bcrypt from "bcryptjs";
import httpStatus from "http-status";
import { envVariable } from "../../config/config";
import AppError from "../../errors/AppError";
import { generateToken } from "../../utils/jwtHelper";
import { IUser } from "../user/user.interface";
import User from "../user/user.model";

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

  const refreshToken = generateToken(
    jwtPayload,
    envVariable.JWT_SECRET_REFRESH,
    envVariable.JWT_SECRET_REFRESH_EXPIRES,
  );

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { password: pass, ...rest } = isUserExist.toObject();

  return {
    accessToken,
    refreshToken,
    user: rest,
  };
};

export const AuthService = {
  credentialLoginService,
};
