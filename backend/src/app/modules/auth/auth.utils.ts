import config from "../../config";
import { createToken } from "../../utils/tokenManage";
import axios from "axios";
import { IJwtPayload } from "./auth.interface";
import AppError from "../../error/AppError";
import httpStatus from "http-status";
import { OAuth2Client } from "google-auth-library";
import firebaseAdmin from "../../utils/firebase";

export const generateTokens = (jwtPayload: IJwtPayload) => {
  const accessToken = createToken({
    payload: jwtPayload,
    access_secret: config.jwt_access_secret as string,
    expity_time: config.jwt_access_expires_in as string,
  });

  const refreshToken = createToken({
    payload: jwtPayload,
    access_secret: config.jwt_refresh_secret as string,
    expity_time: config.jwt_refresh_expires_in as string,
  });

  return { accessToken, refreshToken };
};

export const generateAndReturnTokens = (user: any) => {
  const payload: IJwtPayload = {
    userId: user._id.toString(),
    role: user?.role,
    fullName: user?.fullName || null,
    email: user?.email || null,
    phone: user?.phone || null,
    googleId: user?.googleId || null,
    isVerifiedByAdmin: user?.isVerifiedByAdmin || false,
  };
  console.log(payload, "payload =>>>>");
  const { accessToken, refreshToken } = generateTokens(payload);

  return { user, accessToken, refreshToken };
};

// export const verifyGoogleToken = async (accessToken: string) => {
//   console.log(accessToken,"token =>>>>>>>");
//   const url = `https://www.googleapis.com/oauth2/v3/userinfo`;
//   const { data } = await axios.get(url, {
//     headers: { Authorization: `Bearer ${accessToken}` },
//   });
//   // data: { sub, name, email, picture, ... }
//   console.log({ data });
//   return data;
// };

// export const verifyGoogleToken = async (accessToken: string) => {
//   try {
//     console.log(accessToken, "token =>>>>>>>");
//     const url = `https://www.googleapis.com/oauth2/v3/userinfo`;

//     const { data } = await axios.get(url, {
//       headers: { Authorization: `Bearer ${accessToken}` },
//     });

//     console.log({ data });
//     return data;
//   } catch (err: any) {
//     console.error('Error verifying Google token:', err.response?.data || err.message);
//     // Throw a custom error so the caller knows it's a verification problem
//     throw new AppError(httpStatus.FORBIDDEN, 'Error verifying Google token');
//   }
// };

const client = new OAuth2Client(config.GOOGLE_CLIENT_ID);

export const verifyAppleToken = async (idToken: string) => {
  try {
    // const ticket = await client.verifyIdToken({
    //   idToken,
    //   audience: config.GOOGLE_CLIENT_ID,
    // });

    // const payload = ticket.getPayload();
    const decodedToken = await firebaseAdmin.auth().verifyIdToken(idToken);
    console.log('hello alll======')
    console.dir(decodedToken, { depth: null, colors: true });
    const data = {
      appleId: decodedToken?.uid,
      email: decodedToken?.email,
      name: decodedToken?.name || "",
      picture: decodedToken?.picture || "",
      emailVerified: decodedToken?.email_verified,
    };
    console.log(data,"test data 123=====>")
    return data
  } catch (error) {
     console.log(error,"test data 123=======>")
    throw new AppError(httpStatus.FORBIDDEN, 'Invalid Apple ID token');
  }
};
export const verifyGoogleToken = async (idToken: string) => {
  try {
    // const ticket = await client.verifyIdToken({
    //   idToken,
    //   audience: config.GOOGLE_CLIENT_ID,
    // });

    // const payload = ticket.getPayload();
    const decodedToken = await firebaseAdmin.auth().verifyIdToken(idToken);
    console.log({ decodedToken }, 'check data=')
    return {
      googleId: decodedToken?.sub,
      email: decodedToken?.email,
      name: decodedToken?.name,
      picture: decodedToken?.picture,
      emailVerified: decodedToken?.email_verified,
    };
  } catch (error) {
    throw new AppError(httpStatus.FORBIDDEN, 'Invalid Google ID token');
  }
};