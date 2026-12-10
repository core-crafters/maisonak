/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import httpStatus from 'http-status';
import AppError from '../../error/AppError';
import { IAppleAuthPayload, IUserValidationForApple, IUserValidationForGoogle, TUser, TUserCreate } from './user.interface';
import { User } from './user.models';
import { Block } from '../Block/block.model';
import config from '../../config';
import QueryBuilder from '../../builder/QueryBuilder';
import { otpServices } from '../otp/otp.service';
import { generateOptAndExpireTime } from '../otp/otp.utils';
import { TPurposeType, TReceiverType } from '../otp/otp.interface';
import { otpSendEmail } from '../../utils/emailNotification';
import { createToken, verifyToken } from '../../utils/tokenManage';
import { USER_ROLE } from './user.constants';
import { IJwtPayload } from '../auth/auth.interface';
import { generateAndReturnTokens, verifyAppleToken, verifyGoogleToken } from '../auth/auth.utils';

import { walletService } from '../Finance/Wallet/wallet.service';
import { LOGIN_WITH } from '../auth/auth.constant';
import { guardServiceService } from '../guardService/guardService.service';
import { filterUserTextFields, maskObjectionableContent } from '../../utils/contentFilter';
import Service from '../Service/service.model';
import { SERVICE_STATUS } from '../Service/service.constant';
import { EmergencyService } from '../sos/sosService.model';
import { Withdraw } from '../Finance/Wallet/withdraw.model';
import Otp from '../otp/otp.model';
import bcrypt from 'bcrypt';
import { randomBytes } from 'crypto';
import { rm } from 'fs/promises';
import path from 'path';
import firebaseAdmin from '../../utils/firebase';

export type IFilter = {
  searchTerm?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
};

export interface OTPVerifyAndCreateUserProps {
  otp: string;
  token: string;
}

const createUserToken = async (payload: TUserCreate) => {
  console.log('Payload received in user token service');

  const { email, role, password, isOrganizationProfile } = payload;


  // Check if user already exists
  const userExist = await User.findOne({ email }).setOptions({ ignoreDeleted: true });
  if (userExist) {
    throw new AppError(httpStatus.BAD_REQUEST, 'User already exist!!');
  }

  // Check existing OTP status
  const { isExist, isExpireOtp } = await otpServices.checkOtpByEmail(email);
  const { otp, expiredAt } = generateOptAndExpireTime();

  if (isExist && !isExpireOtp) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      'OTP already sent. Please check your email.',
    );
  }

  const otpPayload = {
    sentTo: email,
    receiverType: 'email' as TReceiverType,
    purpose: 'email-verification' as TPurposeType,
    otp,
    expiredAt,
  };

  // Create or update OTP
  if (isExist && isExpireOtp) {
    await otpServices.updateOtpByEmail(email, {
      otp,
      expiredAt,
    });
  } else if (!isExist) {
    await otpServices.createOtp(otpPayload);
  }

  // Send OTP email
  const configuredReviewerEmail = config.app_reviewer_email?.trim().toLowerCase();
  const configuredReviewerOtp = config.app_reviewer_otp?.trim();
  const isReviewerAccount = Boolean(
    configuredReviewerEmail &&
    configuredReviewerOtp &&
    email.trim().toLowerCase() === configuredReviewerEmail,
  );
  if (!isReviewerAccount) {
    await otpSendEmail({
      sentTo: email,
      subject: 'Your one-time OTP for email verification',
      name: 'N/A',
      otp,
      expiredAt,
    });
  }



  // Create token containing user data for later verification
  const tokenPayload: Partial<TUserCreate> = {
    email,
    password,
    role,
    ...(typeof isOrganizationProfile !== 'undefined' && { isOrganizationProfile }),
  };
  console.log('Token payload:', tokenPayload);
  const token = createToken({
    payload: tokenPayload,
    access_secret: config.create_user_secret as string,
    expity_time: config.create_user_expire_time as string | number,
  });

  return token;
};



const otpVerifyAndCreateUser = async ({
  otp,
  token,
}: OTPVerifyAndCreateUserProps) => {
  if (!token) {
    throw new AppError(httpStatus.BAD_REQUEST, 'Token not found');
  }

  const decodeData = verifyToken({
    token,
    access_secret: config.create_user_secret as string,
  });

  if (!decodeData) {
    throw new AppError(httpStatus.BAD_REQUEST, 'You are not authorized');
  }

  const { password, email, role, fullName } = decodeData as any;
  console.log('decodeData', decodeData);
  // Check OTP match
  const reviewerEmail = config.app_reviewer_email?.trim().toLowerCase();
  const reviewerOtp = config.app_reviewer_otp?.trim();
  const isReviewerOtp = Boolean(
    reviewerEmail &&
    reviewerOtp &&
    email.trim().toLowerCase() === reviewerEmail &&
    otp === reviewerOtp,
  );
  const isOtpValid = isReviewerOtp || await otpServices.otpMatch(email, otp);

  if (!isOtpValid) {
    throw new AppError(httpStatus.BAD_REQUEST, 'Invalid OTP');
  }

  // Check if user already exists
  const existingUser = await User.isUserExist(email);
  if (existingUser) {
    throw new AppError(
      httpStatus.FORBIDDEN,
      'A user already exists with this email',
    );
  }
  let userData;
  if (role === USER_ROLE.CLIENT) {

    userData = {
      email,
      password,
      role,
      isOrganizationProfile: (decodeData as any).isOrganizationProfile ?? false,
      isOrganizationProfileCreteRequestFromNew: true,
      isVerifiedOrganization: false,
      averageRating: 0,
      totalRating: 0,
    }
  } else if (role === USER_ROLE.GUARD) {
    userData = {
      email,
      password,
      role,
      hasHourlyRate: false,
      isUserActive: false,
      averageRating: 0,
      totalRating: 0,
    }
  } else {
    throw new AppError(httpStatus.FORBIDDEN, 'User role not found');
  }
  // Create user
  const newUser = await User.create(userData);
  if (!newUser) {
    throw new AppError(
      httpStatus.INTERNAL_SERVER_ERROR,
      'User creation failed',
    );
  }

  await walletService.walletCreate(newUser._id)
  // Update OTP status
  await otpServices.updateOtpByEmail(email, { status: 'verified' });

  return generateAndReturnTokens(newUser);
};



const createUserWithGoogle = async (payload: IUserValidationForGoogle) => {
  const { accessToken, role, isOrganizationProfile } = payload;

  console.log("payload======>", payload);
  const googleUser = await verifyGoogleToken(accessToken);
  console.log("googleUser======>", googleUser);

  if (!googleUser) throw new AppError(httpStatus.FORBIDDEN, 'User not found');
  // let user = await User.findOne({ googleId: googleUser.sub }).setOptions({ overrideDeletedFilter: true });
  let user = await User.findOne({ email: googleUser.email }).setOptions({ ignoreDeleted: true });

  if (user) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      `User already exist, please login with ${user.loginWth} login`,
    );
  }

  let userData;
  const email = googleUser.email;
  if (role === USER_ROLE.CLIENT) {

    userData = {
      email,
      firebaseUid: googleUser.googleId,
      fullName: maskObjectionableContent(googleUser.name || ''),
      password: googleUser.googleId,
      role,
      isOrganizationProfile: isOrganizationProfile ?? false,
      isOrganizationProfileCreteRequestFromNew: true,
      isVerifiedOrganization: false,
      averageRating: 0,
      totalRating: 0,
      loginWth: LOGIN_WITH.GOOGLE
    }
  } else if (role === USER_ROLE.GUARD) {
    userData = {
      email,
      firebaseUid: googleUser.googleId,
      fullName: maskObjectionableContent(googleUser.name || ''),
      password: googleUser.googleId,
      role,
      hasHourlyRate: false,
      isUserActive: false,
      averageRating: 0,
      totalRating: 0,
      loginWth: LOGIN_WITH.GOOGLE
    }
  } else {
    throw new AppError(httpStatus.FORBIDDEN, 'User role not found');
  }
  // Create user
  const newUser = await User.create(userData);
  if (!newUser) {
    throw new AppError(
      httpStatus.INTERNAL_SERVER_ERROR,
      'User creation failed',
    );
  }

  await walletService.walletCreate(newUser._id)
  // Update OTP status
  // await otpServices.updateOtpByEmail(email, { status: 'verified' });

  return generateAndReturnTokens(newUser);
}

const createUserWithApple = async (payload: IUserValidationForApple) => {
  const { accessToken, role, isOrganizationProfile } = payload;
  const appleUser = await verifyAppleToken(accessToken);
  console.log(appleUser, "appleUser======>")
  if (!appleUser) throw new AppError(httpStatus.FORBIDDEN, 'User not found');

  let user = await User.findOne({ appleId: appleUser.appleId }).setOptions({ ignoreDeleted: true });
  if (user && user.appleId?.toString() !== appleUser.appleId) {
    throw new AppError(httpStatus.BAD_REQUEST, "appleId does not match with the existing user");
  }
  if (user) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      `User already exist, please login with ${user.loginWth} login`,
    );
  }
  let userData;
  if (role === USER_ROLE.CLIENT) {

    userData = {
      appleId: appleUser.appleId,
      firebaseUid: appleUser.appleId,
      email: appleUser.email,
      fullName: maskObjectionableContent(appleUser?.name || payload?.fullName || "New User"),
      password: appleUser.appleId,
      role,
      isOrganizationProfile: isOrganizationProfile ?? false,
      isOrganizationProfileCreteRequestFromNew: true,
      isVerifiedOrganization: false,
      averageRating: 0,
      totalRating: 0,
      loginWth: LOGIN_WITH.APPLE
    }
  } else if (role === USER_ROLE.GUARD) {
    userData = {
      appleId: appleUser.appleId,
      firebaseUid: appleUser.appleId,
      email: appleUser.email,
      fullName: maskObjectionableContent(appleUser?.name || payload?.fullName || "New User"),
      password: appleUser.appleId,
      role,
      hasHourlyRate: false,
      isUserActive: false,
      averageRating: 0,
      totalRating: 0,
      loginWth: LOGIN_WITH.APPLE
    }
  } else {
    throw new AppError(httpStatus.FORBIDDEN, 'User role not found');
  }
  // Create user
  const newUser = await User.create(userData);
  console.log(newUser, "create new user")
  if (!newUser) {
    throw new AppError(
      httpStatus.INTERNAL_SERVER_ERROR,
      'User creation failed',
    );
  }

  await walletService.walletCreate(newUser._id)
  // Update OTP status
  // await otpServices.updateOtpByEmail(email, { status: 'verified' });
  console.log(newUser, "new user for token generate")
  return generateAndReturnTokens(newUser);
};







// ............................rest

const getAllUserQuery = async (
  userId: string,
  query: Record<string, unknown>,
) => {
  const userQuery = new QueryBuilder(User.find({ _id: { $ne: userId } }), query)
    .search(['fullName'])
    .filter()
    .sort()
    .paginate()
    .fields();

  const result = await userQuery.modelQuery;
  const meta = await userQuery.countTotal();
  return { meta, result };
};

const getAllUserCount = async () => {
  const allUserCount = await User.countDocuments();
  return allUserCount;
};

const getUsersOverview = async (userId: string, year: any) => {
  try {
    // Fetch total user count
    const totalUsers = await User.countDocuments();

    // Fetch user growth over time for the specified year (monthly count with month name)
    const userOverview = await User.aggregate([
      {
        $match: {
          createdAt: {
            $gte: new Date(`${year}-01-01`),
            $lt: new Date(`${year + 1}-01-01`),
          }, // Filter by year
        },
      },
      {
        $group: {
          _id: { $month: '$createdAt' }, // Group by month of the 'createdAt' date
          count: { $sum: 1 },
        },
      },
      {
        $project: {
          _id: 1,
          count: 1,
          monthName: {
            $switch: {
              branches: [
                { case: { $eq: ['$_id', 1] }, then: 'January' },
                { case: { $eq: ['$_id', 2] }, then: 'February' },
                { case: { $eq: ['$_id', 3] }, then: 'March' },
                { case: { $eq: ['$_id', 4] }, then: 'April' },
                { case: { $eq: ['$_id', 5] }, then: 'May' },
                { case: { $eq: ['$_id', 6] }, then: 'June' },
                { case: { $eq: ['$_id', 7] }, then: 'July' },
                { case: { $eq: ['$_id', 8] }, then: 'August' },
                { case: { $eq: ['$_id', 9] }, then: 'September' },
                { case: { $eq: ['$_id', 10] }, then: 'October' },
                { case: { $eq: ['$_id', 11] }, then: 'November' },
                { case: { $eq: ['$_id', 12] }, then: 'December' },
              ],
              default: 'Unknown', // Default value in case month is not valid
            },
          },
        },
      },
      { $sort: { _id: 1 } }, // Sort by month (ascending)
    ]);

    // Fetch recent users
    const recentUsers = await User.find({ _id: { $ne: userId } })
      .sort({ createdAt: -1 })
      .limit(6);

    return {
      totalUsers,
      userOverview, // Includes month names with user counts
      recentUsers,
    };
  } catch (error) {
    console.error('Error fetching dashboard overview:', error);
    throw new Error('Error fetching dashboard data.');
  }
};

const getUserById = async (id: string) => {
  const result = await User.findById(id);
  if (!result) {
    throw new AppError(httpStatus.NOT_FOUND, 'User not found');
  }
  return result;
};

// Optimized the function to improve performance, reducing the processing time to 235 milliseconds.
const getMyProfile = async (id: string, fields?: string) => {
  // ✅ Default fields to include when no 'fields' query param is provided
  const defaultFields = ['dob', 'gender', 'phone', 'address', 'profileImage', 'bio', 'role', 'email', 'fullName', 'badgeId'];

  // ✅ Determine which fields to select
  const selectFields = fields
    ? fields.split(',').map(f => f.trim()).join(' ') // if fields provided, use only them
    : defaultFields.join(' '); // otherwise, use defaults

  // ✅ Fetch user data from the database
  const userData = await User.findById(id).populate('badgeId').select(selectFields);

  if (!userData) {
    throw new AppError(httpStatus.NOT_FOUND, 'User not found');
  }

  // ✅ Return the user data
  return userData;
};


const updateMyProfile = async (userId: string, payload: Partial<TUser>) => {
  const filteredPayload = filterUserTextFields(payload, ['fullName', 'about']);
  const updateProfile = await User.findByIdAndUpdate(
    userId,
    { $set: filteredPayload },
    { new: true, runValidators: true }
  );
  if (!updateProfile) {
    throw new AppError(httpStatus.NOT_FOUND, 'User not found');
  }
  return updateProfile;
};
const updateCompanyProfile = async (userId: string, payload: Partial<TUser>) => {
  const filteredPayload = filterUserTextFields(payload, ['companyName']);
  const updateProfile = await User.findByIdAndUpdate(
    userId,
    { $set: filteredPayload },
    { new: true, runValidators: true }
  );
  if (!updateProfile) {
    throw new AppError(httpStatus.NOT_FOUND, 'User not found');
  }
  return updateProfile;
};


const getUserByEmail = async (email: string) => {
  const result = await User.findOne({ email });

  return result;
};

const deleteUploadedFiles = async (filePaths: Array<string | undefined>) => {
  const publicRoot = path.resolve(process.cwd(), 'public');

  await Promise.all(
    filePaths.filter((filePath): filePath is string => Boolean(filePath)).map(async (filePath) => {
      const relativePath = filePath.replace(/^[/\\]+/, '');
      if (!relativePath.startsWith('uploads/')) return;

      const absolutePath = path.resolve(publicRoot, relativePath);
      if (!absolutePath.startsWith(`${publicRoot}${path.sep}`)) return;

      await rm(absolutePath, { force: true });
    }),
  );
};

const deleteMyAccount = async (id: string) => {
  const user: TUser | null = await User.IsUserExistById(id);

  if (!user) {
    throw new AppError(httpStatus.NOT_FOUND, 'User not found');
  }

  const [activeService, activeAdHocRequest, pendingWithdrawal] = await Promise.all([
    Service.exists({
      $or: [{ clientId: id }, { guardId: id }],
      status: SERVICE_STATUS.START,
    }),
    EmergencyService.exists({
      $or: [{ clientId: id }, { guardIds: id }],
      status: 'active',
    }),
    Withdraw.exists({ userId: id, status: 'pending' }),
  ]);

  if (activeService || activeAdHocRequest) {
    throw new AppError(
      httpStatus.CONFLICT,
      'Je account kan niet worden verwijderd zolang er een actieve opdracht loopt. Rond de opdracht eerst af of neem contact op met support.',
    );
  }

  if (pendingWithdrawal) {
    throw new AppError(
      httpStatus.CONFLICT,
      'Je account kan niet worden verwijderd zolang een uitbetaling in behandeling is. Wacht op de verwerking of neem contact op met support.',
    );
  }

  const firebaseUid = user.firebaseUid || user.appleId?.toString();
  const filesToDelete = [
    user.profileImage,
    user.companyProfileImage,
    ...(user.ndLicenseDocuments || []),
    ...(user.diplomaDocuments || []),
    ...(user.companyDocuments || []),
  ];
  const anonymizedPassword = await bcrypt.hash(
    randomBytes(32).toString('hex'),
    Number(config.bcrypt_salt_rounds || 12),
  );
  if (firebaseUid) {
    try {
      await firebaseAdmin.auth().deleteUser(firebaseUid);
    } catch (error: any) {
      if (error?.code !== 'auth/user-not-found') {
        throw error;
      }
    }
  }
  await deleteUploadedFiles(filesToDelete);

  const session = await User.db.startSession();

  try {
    session.startTransaction();

    const userDeleted = await User.findByIdAndUpdate(
      id,
      {
        $set: {
          isDeleted: true,
          email: `deleted-${id}@deleted.invalid`,
          password: anonymizedPassword,
          passwordChangedAt: new Date(),
          fullName: '',
          phone: '',
          phoneCode: '',
          profileImage: '',
          fcmToken: null,
          companyName: '',
          companyPhone: '',
          companyPhoneCode: '',
          companyEmail: '',
          companyProfileImage: '',
          ndLicenseDocuments: [],
          diplomaDocuments: [],
          companyDocuments: [],
          guardServices: [],
          hourlyRates: [],
        },
        $unset: {
          appleId: 1,
          firebaseUid: 1,
          about: 1,
          bio: 1,
          address: 1,
          dob: 1,
          gender: 1,
          ndLicenseNumber: 1,
          yearsOfExperience: 1,
        },
      },
      { new: true, session, runValidators: false },
    );

    if (!userDeleted) {
      throw new AppError(httpStatus.BAD_REQUEST, 'Account verwijderen is mislukt');
    }

    await Promise.all([
      Block.deleteMany({
        $or: [{ blockerId: id }, { blockedId: id }],
      }).session(session),
      Otp.deleteMany({ sentTo: user.email }).session(session),
    ]);

    await session.commitTransaction();
  } catch (error) {
    if (session.inTransaction()) {
      await session.abortTransaction();
    }
    throw error;
  } finally {
    await session.endSession();
  }

  return null;
};

const guardCompleteProfile = async (userId: string, payload: Partial<TUser>) => {
  // const completeProfile = await User.findByIdAndUpdate(
  //   userId,
  //   { $set: { ...payload, hasCompletedProfile: true } },
  //   { new: true, runValidators: true }
  // );
  // if (!completeProfile) {
  //   throw new AppError(httpStatus.NOT_FOUND, 'User not found');
  // }
  // return completeProfile;
  /**
   * If guardServices is provided,
   * generate initial hourlyRates from it
   */
  const updateData: Partial<TUser> = {
    ...filterUserTextFields(payload, ['fullName', 'about']),
    hasCompletedProfile: true,
  };
  if (Array.isArray(payload.guardServices) && payload.guardServices.length > 0) {
    updateData.hourlyRates = payload.guardServices.map((service) => ({
      guardType: service,
      offeredService: [],
      keySkills: [],
      rate: 0,
    }));
  }

  const completeProfile = await User.findByIdAndUpdate(
    userId,
    { $set: updateData },
    {
      new: true,
      runValidators: true,
    }
  );

  if (!completeProfile) {
    throw new AppError(httpStatus.NOT_FOUND, 'User not found');
  }

  return completeProfile;
};
const clientCompleteProfile = async (userId: string, payload: Partial<TUser>) => {
  const filteredPayload = filterUserTextFields(payload, ['fullName', 'about', 'companyName']);
  const completeProfile = await User.findByIdAndUpdate(
    userId,
    { $set: { ...filteredPayload, hasCompletedProfile: true } },
    { new: true, runValidators: true }
  );
  if (!completeProfile) {
    throw new AppError(httpStatus.NOT_FOUND, 'User not found');
  }
  return completeProfile;
};
const clientRequestForOrganizationVerification = async (userId: string, payload: Partial<TUser>) => {
  const filteredPayload = filterUserTextFields(payload, ['companyName']);
  const completeProfile = await User.findByIdAndUpdate(
    userId,
    { $set: { ...filteredPayload, hasCompletedProfile: true, isVerifiedByAdmin: false, isOrganizationProfileCreteRequestFromNew: false, isOrganizationProfile: true } },
    { new: true, runValidators: true }
  );
  if (!completeProfile) {
    throw new AppError(httpStatus.NOT_FOUND, 'User not found');
  }
  return completeProfile;
};
const getUserProfile = async (userId: string) => {
  const profile = await User.findById(
    userId
  ).lean();
  if (!profile) {
    throw new AppError(httpStatus.NOT_FOUND, 'User not found');
  }
  if (profile.role === USER_ROLE.GUARD) {
    const totalHour = await guardServiceService.totalHourCount(userId) || 0
    return { ...profile, totalHour }
  }
  return profile;
};
const checkVerifiedStatus = async (token: any) => {
  if (!token) {
    throw new AppError(httpStatus.BAD_REQUEST, 'Token not found');
  }

  try {
    const decoded = verifyToken({
      token,
      access_secret: config.jwt_access_secret as string,
    });

    if (!decoded) {
      throw new AppError(httpStatus.UNAUTHORIZED, 'Invalid token!');
    }
    const userId = (decoded as IJwtPayload).userId;
    const user = await User.findById(
      userId
    ).setOptions({ ignoreDeleted: true });

    if (!user) {
      return { isVerifiedByAdmin: false };
    }
    const tokenData = generateAndReturnTokens(user);
    return tokenData;
    // return {
    //   isVerifiedByAdmin: user.isVerifiedByAdmin, ...(user.isVerifiedByAdmin && { token: tokenData.accessToken })
    // };
  } catch (error) {
    throw new AppError(httpStatus.UNAUTHORIZED, 'Invalid token!');
  }

};
const updateUserActiveStatus = async (userId: string) => {
  const updatedUser = await User.findByIdAndUpdate(
    userId,
    [
      {
        $set: {
          isUserActive: { $not: "$isUserActive" }
        }
      }
    ],
    { new: true }
  );

  if (!updatedUser) {
    throw new AppError(httpStatus.NOT_FOUND, "User not found");
  }

  return updatedUser;
};

const fcmTokenSetOrRemove = async (
  userId: string,
  fcmToken: string,
  status: string
) => {


  const updateValue = status === 'add' ? fcmToken : '';

  const result = await User.findByIdAndUpdate(
    userId,
    { $set: { fcmToken: updateValue } },
    { new: true }
  );

  if (!result) {
    throw new AppError(httpStatus.NOT_FOUND, 'User not found');
  }

  return null;
};
export const userService = {
  updateUserActiveStatus,
  createUserToken,
  otpVerifyAndCreateUser,
  getMyProfile,
  updateMyProfile,
  getUserById,
  getUserByEmail,
  deleteMyAccount,
  getAllUserQuery,
  getAllUserCount,
  getUsersOverview,
  guardCompleteProfile,
  clientCompleteProfile,
  getUserProfile,
  checkVerifiedStatus,
  clientRequestForOrganizationVerification,
  updateCompanyProfile,
  createUserWithGoogle,
  createUserWithApple,
  fcmTokenSetOrRemove
};
