import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import { MainRoute } from "./app/routes";
import { envVariable } from "./app/config/config";
import { globalErrorHandler } from "./app/middlewares/globalErrorHandler";
const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/v1", MainRoute);

app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "Working on backend",
  });
});

app.use(globalErrorHandler);

export default app;
