import bcrypt from "bcryptjs";
import AppError from "../../errors/AppError";
import { IAuthProvider, IUser } from "./user.interface";
import User from "./user.model";
import httpStatus from "http-status";

const createUserService = async (payload: Partial<IUser>) => {
  const { email, password, ...rest } = payload;

  if (!email) {
    throw new AppError(httpStatus.BAD_REQUEST, "Email is required");
  }

  const isUserExist = await User.findOne({ email });
  if (isUserExist) {
    throw new AppError(httpStatus.BAD_REQUEST, "User Already Exist");
  }
  const hashedPassword = await bcrypt.hash(password as string, 10);

  const authProvider: IAuthProvider = {
    provider: "credentials",
    providerId: email as string,
  };

  const user = await User.create({
    email,
    password: hashedPassword,
    auths: [authProvider],
    ...rest,
  });
  return user;
};

const getAllUserService = async () => {
  const user = await User.find({});
  const totalUser = await User.countDocuments();
  return {
    data: user,
    meta: {
      total: totalUser,
    },
  };
};

export const userService = {
  createUserService,
  getAllUserService,
};
