import AppError from "../../errors/AppError";
import { IUser } from "./user.interface";
import User from "./user.model";

const createUserService = async (payload: Partial<IUser>) => {
  if (!payload.email) {
    throw new Error("Email is required");
  }

  const existingUser = await User.findOne({ email: payload.email });

  if (existingUser) {
    throw new AppError(409, "Email already exists");
  }

  const user = await User.create(payload);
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
