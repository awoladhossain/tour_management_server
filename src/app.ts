import express, { Request, Response } from "express";
import { userRoutes } from "./app/modules/user/user.routes";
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

export default app;
