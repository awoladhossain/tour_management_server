import "dotenv/config";

interface ENVConfig {
  PORT: string;
  MONGO_URI: string;
  NODE_ENV: "development" | "production";
  JWT_SECRET_ACCESS: string;
  JWT_SECRET_EXPIRES: string;
  JWT_SECRET_REFRESH: string;
  JWT_SECRET_REFRESH_EXPIRES: string;
  BCRYPT_SALT_ROUND: string;
  SUPER_ADMIN_EMAIL: string;
  SUPER_ADMIN_PASSWORD: string;
}

const loadEnvConfig = (): ENVConfig => {
  const requiredEnvVariables: string[] = [
    "PORT",
    "MONGO_URI",
    "NODE_ENV",

    "JWT_SECRET_ACCESS",
    "JWT_SECRET_EXPIRES",

    "JWT_SECRET_REFRESH",
    "JWT_SECRET_REFRESH_EXPIRES",

    "BCRYPT_SALT_ROUND",
    "SUPER_ADMIN_EMAIL",
    "SUPER_ADMIN_PASSWORD",
  ];
  requiredEnvVariables.forEach((key) => {
    if (!process.env[key]) {
      throw new Error(`the required env variable is missing ${key}`);
    }
  });
  return {
    PORT: process.env.PORT as string,
    MONGO_URI: process.env.MONGO_URI as string,
    NODE_ENV: process.env.NODE_ENV as "development" | "production",
    
    JWT_SECRET_ACCESS: process.env.JWT_SECRET_ACCESS as string,
    JWT_SECRET_EXPIRES: process.env.JWT_SECRET_EXPIRES as string,

    JWT_SECRET_REFRESH: process.env.JWT_SECRET_REFRESH as string,
    JWT_SECRET_REFRESH_EXPIRES: process.env
      .JWT_SECRET_REFRESH_EXPIRES as string,

    BCRYPT_SALT_ROUND: process.env.BCRYPT_SALT_ROUND as string,
    SUPER_ADMIN_EMAIL: process.env.SUPER_ADMIN_EMAIL as string,
    SUPER_ADMIN_PASSWORD: process.env.SUPER_ADMIN_PASSWORD as string,
  };
};

export const envVariable = loadEnvConfig();
