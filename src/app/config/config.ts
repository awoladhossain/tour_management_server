import "dotenv/config";

interface ENVConfig {
  PORT: string;
  MONGO_URI: string;
  NODE_ENV: "development" | "production";
  JWT_SECRET_ACCESS: string;
  JWT_SECRET_EXPIRES: string;
  BCRYPT_SALT_ROUND: string;
}

const loadEnvConfig = (): ENVConfig => {
  const requiredEnvVariables: string[] = [
    "PORT",
    "MONGO_URI",
    "NODE_ENV",
    "JWT_SECRET_ACCESS",
    "JWT_SECRET_EXPIRES",
    "BCRYPT_SALT_ROUND",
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
    BCRYPT_SALT_ROUND: process.env.BCRYPT_SALT_ROUND as string,
  };
};

export const envVariable = loadEnvConfig();
