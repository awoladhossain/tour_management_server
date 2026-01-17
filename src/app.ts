
import express, { type Request, type Response } from "express";
const app = express();


app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "Working on backend",
  });
});

export default app;
