import { Router } from "express";
import auth from "../../middleware/auth";
import { USER_ROLE } from "../user/user.constants";
import { favoriteController } from "./favorite.controller";

export const favoriteRoutes= Router()

favoriteRoutes.get('/favorite-list',auth(USER_ROLE.CLIENT),favoriteController.clientFetchAllFavoriteList)
favoriteRoutes.patch('/toggle-favorite-user/:favoriteUserId',auth(USER_ROLE.CLIENT),favoriteController.toggleFavoriteUser)