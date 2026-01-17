import "dotenv/config";

interface ENVConfig {
  PORT: string;
  MONGO_URI: string;
  NODE_ENV: "development" | "production";
}

const loadEnvConfig = (): ENVConfig => {
  const requiredEnvVariables: string[] = ["PORT", "MONGO_URI", "NODE_ENV"];
  requiredEnvVariables.forEach((key) => {
    if (!process.env[key]) {
      throw new Error(`the required env variable is missing ${key}`);
    }
  });
  return {
    PORT: process.env.PORT as string,
    MONGO_URI: process.env.MONGO_URI as string,
    NODE_ENV: process.env.NODE_ENV as "development" | "production",
  };
};

export const envVariable = loadEnvConfig()
