import { LeaveOrKickFromService } from './../leaveOrKickFromService/leaveOrKickFromService.model';
import { Router } from "express";
import Service from "./service.model";
import { serviceController } from "./service.controller";
import auth from "../../middleware/auth";
import { USER_ROLE } from "../user/user.constants";
import { leaveOrKickFromServiceController } from "../leaveOrKickFromService/leaveOrKickFromService.controller";
import { cancellationController } from '../Cancellation/cancellation.controller';
import parseData from '../../middleware/parseData';
import fileUpload from '../../middleware/fileUpload';
import validateRequest from '../../middleware/validateRequest';
import { updateServiceCategoryZodSchema } from './service.validation';
import { optionalAuth } from '../../middleware/optionalAuth';
const upload = fileUpload('./public/uploads/icons');

export const serviceRoutes = Router()

serviceRoutes.post('/hire-single-guard', auth(USER_ROLE.CLIENT), serviceController.hireSingleGuard)
serviceRoutes.post('/hire-multiple-guard', auth(USER_ROLE.CLIENT), serviceController.hireMultipleGuard)
serviceRoutes.patch('/guard-join-multi-booking-service/:serviceId', auth(USER_ROLE.GUARD), serviceController.guardJoinMultiBookingService)
serviceRoutes.patch('/guard-confirmation/:serviceId', auth(USER_ROLE.GUARD), serviceController.guardConfirmation)
serviceRoutes.get('/guard-profile-for-hire', (req, res, next) => {
  const token =
    req.headers?.authorization?.split(' ')[1] ||
    (req.headers?.token as string | undefined);

  if (token) {
    // Call auth middleware if token exists
    return auth(USER_ROLE.CLIENT)(req, res, next);
  }
  // else skip auth
  next();
}, serviceController.getGuardProfileForHire)

// start service 
serviceRoutes.patch('/start-service/:serviceId', auth(USER_ROLE.CLIENT, USER_ROLE.GUARD), serviceController.startService)





// get service status wise 

serviceRoutes.get('/service-status-wise', auth(USER_ROLE.CLIENT, USER_ROLE.GUARD), serviceController.getServiceStatusWise)
serviceRoutes.get('/service-details/:serviceId', auth(USER_ROLE.CLIENT, USER_ROLE.GUARD), serviceController.getServiceDetails)
serviceRoutes.get('/multi-booking-guard-list/:serviceId', auth(USER_ROLE.CLIENT), serviceController.getMultiBookingGuardList)


// leave or kick from service
serviceRoutes.patch('/kick-from-service/:serviceId', auth(USER_ROLE.CLIENT), leaveOrKickFromServiceController.kickFromService);
serviceRoutes.patch('/leave-from-service/:serviceId', auth(USER_ROLE.GUARD), leaveOrKickFromServiceController.leaveFromService);


// complete service and payment  
serviceRoutes.patch('/complete-service-and-give-payment/:serviceId', auth(USER_ROLE.CLIENT), serviceController.completeServiceAndPayment);
// guard get money form  service to wallet
serviceRoutes.post('/guard-get-money-from-service-to-wallet/:serviceId', auth(USER_ROLE.GUARD), serviceController.guardGetMoneyFromServiceToWallet);


// admin approve for guest payment  or admin reject for guest payment
serviceRoutes.get('/admin-fetch-kick-or-leave-list', auth(USER_ROLE.ADMIN), serviceController.adminFetchKickOrLeaveList);
serviceRoutes.patch('/admin-approve-or-reject-guest-payment/:id', auth(USER_ROLE.ADMIN), serviceController.adminApproveOrRejectGuestPayment);
serviceRoutes.get('/all-service', auth(USER_ROLE.ADMIN), serviceController.adminGetAllService);


// cancelation by client 
serviceRoutes.post('/:serviceId/cancel-by-client', auth(USER_ROLE.CLIENT), cancellationController.clientCancelService);

// remove service by client 
serviceRoutes.delete('/:serviceId/remove-by-client', auth(USER_ROLE.CLIENT), cancellationController.removeServiceByClient)


// guard work date search
serviceRoutes.get('/guard-worked-date/:guardId', auth(USER_ROLE.CLIENT), serviceController.guardWorkDateList)






// service category create by admin 
serviceRoutes.post('/create-service-category', auth(USER_ROLE.ADMIN),
  upload.single('icons'),
  parseData(),
  serviceController.createServiceCategory)
serviceRoutes.patch('/update-service-category/:id', auth(USER_ROLE.ADMIN),
  upload.single('icons'),
  parseData(),
  validateRequest(updateServiceCategoryZodSchema),
  serviceController.updateServiceCategory)

  serviceRoutes.get('/get-all-service-category', optionalAuth(USER_ROLE.ADMIN), serviceController.getAllServiceCategory)