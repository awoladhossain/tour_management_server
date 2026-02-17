import bcrypt from "bcryptjs";
import { envVariable } from "../config/config";
import { IAuthProvider, IUser, Role } from "../modules/user/user.interface";
import User from "../modules/user/user.model";
import { pinoLogger } from "./pino.logger";

export const seedSuperAdmin = async () => {
  try {
    const isSuperAdminExist = await User.findOne({
      email: envVariable.SUPER_ADMIN_EMAIL,
    });
    if (isSuperAdminExist) {
      pinoLogger.info("Super Admin Already Exist");
      return;
    }

    const saltRounds = Number(envVariable.BCRYPT_SALT_ROUND) || 12;

    const hashedPassword = await bcrypt.hash(
      envVariable.SUPER_ADMIN_PASSWORD,
      saltRounds,
    );

    const authProvider: IAuthProvider = {
      provider: "credentials",
      providerId: envVariable.SUPER_ADMIN_EMAIL,
    };

    const payload: IUser = {
      name: "Super Admin",
      email: envVariable.SUPER_ADMIN_EMAIL,
      role: Role.SUPER_ADMIN,
      password: hashedPassword,
      isVerified: true,
      auths: [authProvider],
    };

    const createSuperAdmin = await User.create(payload);
    pinoLogger.info("super admin created Successfully");
  } catch (error) {
    pinoLogger.error(error);
  }
};
