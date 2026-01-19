import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import { MainRoute } from "./app/routes";
const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/v1", MainRoute);

app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "Working on backend",
  });
});

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  res.status(500).json({
    success:false,
    message:`Something went wrong!! ${err.message}`
  })
});

export default app;
