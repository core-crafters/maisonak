import express, { Router } from 'express';
import { connectMollie, mollieCallback } from './mollie.controller';
import auth from '../../../middleware/auth';
import { USER_ROLE } from '../../user/user.constants';

const mollieRoutes = Router();

// Guard clicks this to start OAuth
mollieRoutes.get('/connect', auth(USER_ROLE.GUARD), connectMollie);

// Mollie will redirect here after connect
mollieRoutes.get('/callback', mollieCallback);

export default mollieRoutes;