import experess from "express";
import { userControllers } from "./user.controller";
import { validateRequest } from "../../middlewares/validateRequest";
import { createUserZodSchema } from "./user.validation";

const router = experess.Router();

router.post(
  "/register",
  validateRequest(createUserZodSchema),
  userControllers.createUser,
);
router.get("/all-users", userControllers.getAllUser);

export const UserRoutes = router;
