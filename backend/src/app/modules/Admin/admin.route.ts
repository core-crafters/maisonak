import { Router } from "express";
import auth from "../../middleware/auth";
import { USER_ROLE } from "../user/user.constants";
import { adminController } from "./admin.controller";
import validateRequest from "../../middleware/validateRequest";
import { adminValidation } from "./admin.validation";

export const adminRoutes = Router();

adminRoutes
    .patch('/block/:id', auth(USER_ROLE.ADMIN, USER_ROLE.SUPER_ADMIN), adminController.blockedUser)
    .delete('/delete/:id', auth(USER_ROLE.ADMIN, USER_ROLE.SUPER_ADMIN), adminController.deleteUser)
adminRoutes.post('/create-new-admin', auth(USER_ROLE.SUPER_ADMIN), validateRequest(adminValidation.createAdminDataSchema), adminController.createNewAdmin)
adminRoutes.get('/admin-lists', auth(USER_ROLE.SUPER_ADMIN), adminController.getAdminLists)
adminRoutes.get('/admin-commission', auth(USER_ROLE.ADMIN, USER_ROLE.SUPER_ADMIN), adminController.getAdminCommission)
adminRoutes.patch('/update-admin-commission', auth(USER_ROLE.SUPER_ADMIN,USER_ROLE.ADMIN), adminController.updateAdminCommission)

