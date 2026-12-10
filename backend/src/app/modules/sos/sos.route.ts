import { Router } from "express";
import { USER_ROLE } from "../user/user.constants";
import auth from "../../middleware/auth";
import { sosController } from "./sos.controller";
import fileUpload from "../../middleware/fileUpload";
import parseData from "../../middleware/parseData";
import validateRequest from "../../middleware/validateRequest";
import { sosValidation } from "./sos.validation";
const upload = fileUpload('./public/uploads/sos');
export const sosRoutes = Router();

//emergency service creation by client
sosRoutes.post('/create-emergency-service',
    auth(USER_ROLE.CLIENT),
    validateRequest(sosValidation.createEmergencyServiceSchema),
    sosController.createEmergencyService);

sosRoutes.get('/guard-fetch-emergency-service',
    auth(USER_ROLE.GUARD),
    sosController.guardFetchEmergencyService);
sosRoutes.get('/client-fetch-emergency-service',
    auth(USER_ROLE.CLIENT),
    sosController.clientFetchEmergencyService);
sosRoutes.get('/admin-fetch-emergency-service',
    auth(USER_ROLE.ADMIN),
    sosController.adminFetchEmergencyService);

// guard join emergency service max 2 guards can join
sosRoutes.patch('/guard-join-emergency-service/:serviceId',
    auth(USER_ROLE.GUARD),
    sosController.guardJoinEmergencyService);





// admin create sos service
sosRoutes.post('/create-sos-service',
    auth(USER_ROLE.ADMIN),
    upload.single('icon'),
    parseData(),
    validateRequest(sosValidation.sosSchema),
    sosController.adminCreateSOS);
sosRoutes.patch('/update-sos-service/:sosId',
    auth(USER_ROLE.ADMIN),
    upload.single('icon'),
    parseData(),
    validateRequest(sosValidation.sosSchema),
    sosController.adminUpdateSOS);

sosRoutes.get('/get-sos-list', sosController.getSOSList);