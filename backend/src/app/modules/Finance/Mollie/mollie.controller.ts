// controllers/mollie.controller.ts
import { Request, Response } from 'express';
import crypto from 'crypto';
import axios from 'axios';

import config from '../../../config';

const MOLLIE_CLIENT_ID = config.mollie.mollie_client_id!;
const MOLLIE_CLIENT_SECRET = config.mollie.mollie_client_secret!;
const REDIRECT_URI = 'https://yourapp.com/mollie/callback';

// Generate random state for CSRF protection
function generateState(userId: string) {
    const random = crypto.randomBytes(8).toString('hex');
    return `${userId}:${random}`;
}

// Step 1: Redirect Guard to Mollie OAuth
export const connectMollie = (req: Request, res: Response) => {
  const state = generateState(req.user!.userId);
  // Save state in session / db for verification
  console.log('Generated Mollie state:', state);
 

  const authorizeUrl = `https://www.mollie.com/oauth2/authorize?client_id=${MOLLIE_CLIENT_ID}&redirect_uri=${REDIRECT_URI}&state=${state}&scope=organizations.read+organizations.write+payments.read+payments.write`;
console.log('Redirecting to Mollie OAuth URL:', authorizeUrl);
  res.redirect(authorizeUrl);
};

// Step 2: Mollie redirects back here
export const mollieCallback = async (req: Request, res: Response) => {
  const { code, state } = req.query;



  try {
    // Exchange code for access token
    const tokenResponse = await axios.post(
      'https://api.mollie.com/oauth2/tokens',
      new URLSearchParams({
        grant_type: 'authorization_code',
        client_id: MOLLIE_CLIENT_ID,
        client_secret: MOLLIE_CLIENT_SECRET,
        code: code as string,
        redirect_uri: REDIRECT_URI,
      }).toString(),
      {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      }
    );
    console.log('Mollie token response:', tokenResponse);
    const { access_token, refresh_token, scope, expires_in, organization_id } = tokenResponse.data;

    // Save connected account info in DB (Guard model)
    const guardId = req.user!.userId; // assuming you have auth middleware
    // await Guard.findByIdAndUpdate(guardId, {
    //   mollie: {
    //     accessToken: access_token,
    //     refreshToken: refresh_token,
    //     expiresIn: expires_in,
    //     organizationId: organization_id,
    //     scope,
    //   },
    // });

    // res.redirect('/dashboard?mollie=connected'); // redirect to dashboard
  } catch (err) {
    console.error(err);
    res.status(500).send('Mollie connect failed');
  }
};
