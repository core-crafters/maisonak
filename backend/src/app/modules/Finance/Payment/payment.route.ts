import { Router } from "express";
import auth from "../../../middleware/auth";
import { USER_ROLE } from "../../user/user.constants";
import { PaymentController } from "./payment.controller";


export const PaymentRoutes = Router();
PaymentRoutes.post('/create-payment-link', auth(USER_ROLE.GUARD, USER_ROLE.CLIENT), PaymentController.createPaymentLink);
PaymentRoutes.post('/payment-for-organization', auth( USER_ROLE.CLIENT), PaymentController.paymentForOrganization);

PaymentRoutes.post('/mollie-onboarding', auth(USER_ROLE.GUARD, USER_ROLE.CLIENT), PaymentController.createMollieOnboardingLink);


// organization payment data fetch
PaymentRoutes.get('/organization-payment-data', auth(USER_ROLE.ADMIN), PaymentController.adminGetOrganizationPaymentData)

PaymentRoutes.get('/confirmation', PaymentController.paymentConfirmation);

//client spending history

PaymentRoutes.get('/client-spending-history', auth(USER_ROLE.CLIENT), PaymentController.clientSpendingHistory);
PaymentRoutes.get('/guard-earning-history', auth(USER_ROLE.GUARD), PaymentController.guardEarningHistory);



// admin earning calculation
PaymentRoutes.get('/admin-service-earning-history', auth(USER_ROLE.ADMIN), PaymentController.adminEarningHistory);
