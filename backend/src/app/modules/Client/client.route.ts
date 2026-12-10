import { Router } from "express";
import auth from "../../middleware/auth";
import { USER_ROLE } from "../user/user.constants";
import { clientController } from "./client.controller";
import { NextFunction, Request, Response } from "express";

export const clientRoutes= Router()

const optionalClientAuth = (req: Request, res: Response, next: NextFunction) => {
  const token =
    req.headers?.authorization?.split(' ')[1] ||
    (req.headers?.token as string | undefined);

  if (token) return auth(USER_ROLE.CLIENT)(req, res, next);
  next();
};

clientRoutes.get('/guard-list-for-hire', optionalClientAuth, clientController.guardListForHire)
clientRoutes.get('/top-rated-guards', optionalClientAuth, clientController.getTopRatedGuards)