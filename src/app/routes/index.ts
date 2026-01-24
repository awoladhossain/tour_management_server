import { Router } from "express";
import { UserRoutes } from "../modules/user/user.routes";
import { AuthRouter } from "../modules/auth/auth.routes";

const router = Router();

const routeModule = [
  {
    path: "/user",
    route: UserRoutes,
  },
  {
    path: "/auth",
    route: AuthRouter,
  },
];

routeModule.forEach((route) => {
  router.use(route.path, route.route);
});

export const MainRoute = router;
