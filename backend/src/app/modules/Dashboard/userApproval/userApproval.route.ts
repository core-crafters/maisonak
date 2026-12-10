import { Router } from "express";
import auth from "../../../middleware/auth";

import { USER_ROLE } from "../../user/user.constants";
import { userApprovalController } from "./userApproval.controller";

export const userApproverRoute=  Router();


userApproverRoute.get('/approval-list',auth(USER_ROLE.ADMIN), userApprovalController.getUserApprovalList);
userApproverRoute.patch('/approve-user/:userId',auth(USER_ROLE.ADMIN), userApprovalController.approveUser);
userApproverRoute.patch('/reject-user/:userId',auth(USER_ROLE.ADMIN), userApprovalController.rejectUser);


// ========================================================
// after approval user


userApproverRoute.get('/approved-guard-list',auth(USER_ROLE.ADMIN), userApprovalController.getApprovedGuardList);
userApproverRoute.get('/approved-client-list',auth(USER_ROLE.ADMIN), userApprovalController.getApprovedClientList);
