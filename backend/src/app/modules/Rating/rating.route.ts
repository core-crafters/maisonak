import { Router } from "express";
import auth from "../../middleware/auth";
import { USER_ROLE } from "../user/user.constants";
import RatingController from "./rating.controller";
import validateRequest from "../../middleware/validateRequest";
import { ratingValidations } from "./rating.validaton";



export const RatingRoutes = Router();

RatingRoutes.post('/create-rating', auth(USER_ROLE.GUARD, USER_ROLE.CLIENT),validateRequest(ratingValidations.ratingValidationSchema), RatingController.createRating);
RatingRoutes.get('/received_or_gave_rating/:serviceId',auth(USER_ROLE.GUARD,USER_ROLE.CLIENT), RatingController.receivedOrGaveRating);



// for app rating 
RatingRoutes.post('/create-app-rating', auth(USER_ROLE.GUARD, USER_ROLE.CLIENT), RatingController.createAppRating);
RatingRoutes.get('/get-app-rating', auth(USER_ROLE.GUARD, USER_ROLE.CLIENT, USER_ROLE.ADMIN), RatingController.getAppRating);



// user rating ( all rating list)

RatingRoutes.get('/all-rating/:userId', RatingController.getUsersRatingById);
RatingRoutes.get('/all-rating-overview/:userId', RatingController.getUsersRatingOverviewById);

// admin get all rating list with filter and pagination
RatingRoutes.get('/admin/all-rating', auth(USER_ROLE.ADMIN), RatingController.adminGetAllRating);