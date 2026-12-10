import { Router } from 'express';

import auth from '../../middleware/auth';
import validateRequest from '../../middleware/validateRequest';

import { USER_ROLE } from '../user/user.constants';
import { reportValidation } from './report.validation';
import { reportControllers } from './report.controller';

export const reportRoutes = Router();

reportRoutes
  .post(
    '/create',
    auth(USER_ROLE.CLIENT, USER_ROLE.GUARD), // only client and guard can report
    validateRequest(reportValidation.createReportZodValidationSchema),
    reportControllers.createReport
  )
  .post(
    '/content',
    auth(USER_ROLE.CLIENT, USER_ROLE.GUARD),
    validateRequest(reportValidation.createContentReportZodValidationSchema),
    reportControllers.createContentReport,
  )
  .patch(
    '/moderate/:reportId',
    auth(USER_ROLE.ADMIN, USER_ROLE.SUPER_ADMIN),
    validateRequest(reportValidation.moderateReportZodValidationSchema),
    reportControllers.moderateReport,
  )
  .patch(
    '/update/:reportId',
    auth(USER_ROLE.ADMIN, USER_ROLE.SUPER_ADMIN), // only admin can update reports
    reportControllers.updateReport
  )
  .get(
    '/',
    auth(USER_ROLE.ADMIN, USER_ROLE.SUPER_ADMIN), // only admin can get all reports
    reportControllers.adminGetReports
  );
