import { Router } from "express";
import { userRoutes } from "../modules/user/user.routes";

const router = Router();

const routeModule = [
  {
    path: "/user",
    route: userRoutes,
  },
];

routeModule.forEach((route) => {
  router.use(route.path, route.route);
});


export const MainRoute = router;