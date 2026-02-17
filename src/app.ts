import cors from "cors";
import express, { Request, Response } from "express";
import { globalErrorHandler } from "./app/middlewares/globalErrorHandler";
import notFound from "./app/middlewares/notFound";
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

app.use(globalErrorHandler);
app.use(notFound);

export default app;
