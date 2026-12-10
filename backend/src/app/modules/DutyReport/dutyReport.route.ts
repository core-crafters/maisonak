import { Router } from "express";
import auth from "../../middleware/auth";
import { USER_ROLE } from "../user/user.constants";
import fileUpload from "../../middleware/fileUpload";
import parseData from "../../middleware/parseData";
import { dutyReportController } from "./dutyReport.controller";
const upload = fileUpload('./public/uploads/dutyReport');

export const dutyReportRoutes = Router()

dutyReportRoutes.post('/create/:serviceId',
    auth(USER_ROLE.GUARD),
    upload.fields([
        { name: 'images', maxCount: 5 },

    ]),
    parseData(),
    dutyReportController.createDutyReport)

dutyReportRoutes.get('/:serviceId', auth(USER_ROLE.CLIENT, USER_ROLE.GUARD), dutyReportController.getDutyReportByServiceId)