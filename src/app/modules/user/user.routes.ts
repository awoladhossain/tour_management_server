import experess from "express";
import { userControllers } from "./user.controller";

const router = experess.Router();

router.post("/register", userControllers.createUser);
router.get("/", userControllers.getAllUser);

export const userRoutes = router;
