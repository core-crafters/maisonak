import { Router } from "express";
import { USER_ROLE } from "../../user/user.constants";
import auth from "../../../middleware/auth";
import { dashboardOverviewController } from "./dashboardOverview.controller";

export const dashboardOverviewRoutes = Router()


dashboardOverviewRoutes.get('/', auth(USER_ROLE.ADMIN), dashboardOverviewController.getDashboardOverview) 