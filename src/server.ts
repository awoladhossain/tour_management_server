import http from "http";
import mongoose from "mongoose";
import "dotenv/config";
import app from "./app.js";
import pino from "pino";
import { envVariable } from "./app/config/config.js";

const server = http.createServer(app);
const logger = pino();

// function getEnv(name: string): string {
//   const value = envVariable.MONGO_URI;
//   if (!value) {
//     throw new Error(`{name} is not defined`);
//   }
//   return value;
// }

const PORT = Number(envVariable.PORT) || 9000;
const MONGO_URI = envVariable.MONGO_URI as string;

async function start() {
  try {
    await mongoose.connect(MONGO_URI);
    logger.info("DB connected");

    server.listen(PORT, () => {
      logger.info(`Server listening on ${PORT}`);
    });
  } catch (err) {
    logger.error(err, "Startup error");
    process.exit(1);
  }
}

// process.on("unhandledRejection", async (err) => {
//   console.log("unhandledRejection detected, server shutting down....", err);
//   if (server) {
//     server.close(() => {
//       process.exit(1);
//     });
//   }
//   process.exit(1);
// });

// process.on("uncaughtException", async (err) => {
//   console.log("uncaughtException detected, server shutting down....", err);
//   if (server) {
//     server.close(() => {
//       process.exit(1);
//     });
//   }
//   process.exit(1);
// });

// process.on("SIGTERM", async () => {
//   console.log("SIGTERM received. Shutting down...");
//   await mongoose.disconnect();
//   server.close();
// });

// process.on("SIGINT", async () => {
//   console.log("SIGINT received... Shutting down....");
//   if (server) {
//     server.close(() => {
//       process.exit(1);
//     });
//   }
//   process.exit(1);
// });

// unhandle rejection error
// Promise.reject( new Error("i forgot"))

// uncaught exception
// throw new Error("i forgot to work")

const shutDown = async (signal: string, err?: unknown) => {
  logger.error({ signal, err }, "Shutt down ...");
  await mongoose.disconnect();

  server.close(() => {
    process.exit(0);
  });
};

process.on("unhandledRejection", (err) => shutDown("unhandledRejection", err));
process.on("uncaughtException", (err) => shutDown("uncaughtException", err));
process.on("SIGTERM", () => shutDown("SIGTERM"));
process.on("SIGINT", () => shutDown("SIGINT"));

start();
