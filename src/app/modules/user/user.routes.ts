import experess from "express";
import { userControllers } from "./user.controller";

const router = experess.Router();

router.post("/register", userControllers.createUser);

export const userRoutes = router;
