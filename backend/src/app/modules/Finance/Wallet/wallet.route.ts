import { Router } from "express";
import { WalletController } from "./wallet.controller";
import auth from "../../../middleware/auth";
import { USER_ROLE } from "../../user/user.constants";

export const walletRoutes = Router();

// walletRoutes.post('/create-wallet',auth(USER_ROLE.GUARD), WalletController.walletCreate);
walletRoutes.get('/get-wallet-with-balance', auth(USER_ROLE.GUARD), WalletController.getWalletWithBalance);
walletRoutes.get('/guard-total-earnings', auth(USER_ROLE.GUARD), WalletController.getGuardTotalEarnings);

walletRoutes.post('/withdraw', auth(USER_ROLE.GUARD), WalletController.withdraw);
walletRoutes.get('/admin-fetch-withdrawal-list', auth(USER_ROLE.ADMIN), WalletController.adminFetchWithdrawalList);
walletRoutes.get('/guard-fetch-withdrawal-list', auth(USER_ROLE.GUARD), WalletController.guardFetchWithdrawalList);