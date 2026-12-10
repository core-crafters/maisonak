import { Router } from "express";
import { guardServiceController } from "./guardService.controller";
import auth from "../../middleware/auth";
import { USER_ROLE } from "../user/user.constants";

export const guardServiceRoutes = Router();
guardServiceRoutes.get('/shift-details/:serviceId',auth(USER_ROLE.GUARD), guardServiceController.getShiftDetails);
guardServiceRoutes.post('/upsert-guard-duty-service/:serviceId',auth(USER_ROLE.GUARD), guardServiceController.upsertGuardDutyService);
guardServiceRoutes.post('/total-hour-count',auth(USER_ROLE.GUARD), guardServiceController.totalHourCount);


