import { Router } from "express";
import auth from "../../middleware/auth";
import { USER_ROLE } from "../user/user.constants";
import SettingController from "./setting.controller";
import validateRequest from "../../middleware/validateRequest";
import { settingValidation } from "./setting.validation";

const router = Router();

router.patch(
    "/update-setting",
    validateRequest(settingValidation.updateSettingValidationSchema),
    auth(USER_ROLE.ADMIN,USER_ROLE.SUPER_ADMIN),
    SettingController.updateSetting
);

router.get(
    "/get-setting",
    // auth(USER_ROLE.ADMIN, USER_ROLE.USER, USER_ROLE.VENDOR),
    SettingController.getSetting
);

export const SettingRoutes = router;
