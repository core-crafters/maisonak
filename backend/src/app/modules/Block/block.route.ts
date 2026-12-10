import { Router } from 'express';
import auth from '../../middleware/auth';
import { USER_ROLE } from '../user/user.constants';
import { blockControllers } from './block.controller';

export const blockRoutes = Router();

blockRoutes.get(
  '/list',
  auth(USER_ROLE.CLIENT, USER_ROLE.GUARD),
  blockControllers.getBlockedUsers,
);
blockRoutes.post(
  '/:userId',
  auth(USER_ROLE.CLIENT, USER_ROLE.GUARD),
  blockControllers.blockUser,
);
blockRoutes.delete(
  '/:userId',
  auth(USER_ROLE.CLIENT, USER_ROLE.GUARD),
  blockControllers.unblockUser,
);
