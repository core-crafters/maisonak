import { Router } from "express";
import { USER_ROLE } from "../user/user.constants";
import auth from "../../middleware/auth";
import { guardController } from "./guard.controller";


export const guardRoutes = Router();


guardRoutes.get('/service-with-hourly-rate', auth(USER_ROLE.GUARD), guardController.serviceWithHourlyRate)
guardRoutes.patch('/service-with-hourly-rate', auth(USER_ROLE.GUARD), guardController.updateGuardHourlyRates)
guardRoutes.get('/guard-earning-details', auth(USER_ROLE.GUARD), guardController.getGuardEarningDetails)