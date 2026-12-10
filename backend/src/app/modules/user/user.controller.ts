import { Request, Response } from 'express';
import catchAsync from '../../utils/catchAsync';
import sendResponse from '../../utils/sendResponse';
import { userService } from './user.service';
import httpStatus from 'http-status';
import { storeFile, storeFiles } from '../../utils/fileHelper';
import { User } from './user.models';
import mongoose from 'mongoose';
import AppError from '../../error/AppError';


const createUser = catchAsync(async (req: Request, res: Response) => {
  console.log(req.body);
  const createUserToken = await userService.createUserToken(req.body);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Check email for OTP',
    data: createUserToken,
  });
});



const userCreateVerification = catchAsync(async (req, res) => {
  console.log('..........1..........');
  const token = req.headers?.token as string;
  console.log('token', token);
  const { otp } = req.body;
  console.log('otp', otp);
  const newUser = await userService.otpVerifyAndCreateUser({ otp, token });

  return sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'User create successfully',
    data: newUser,
  });
});

const createUserWithGoogle = catchAsync(async (req: Request, res: Response) => {
  console.log(req.body, "hello google user ");
  const createUserToken = await userService.createUserWithGoogle(req.body);

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'user created successfully with google',
    data: createUserToken,
  });
});
const createUserWithApple = catchAsync(async (req: Request, res: Response) => {
  const createUserToken = await userService.createUserWithApple(req.body);

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: 'user created successfully with apple',
    data: createUserToken,
  });
});

const getAllUsers = catchAsync(async (req, res) => {
  const { userId } = req.user;
  const result = await userService.getAllUserQuery(userId, req.query);

  sendResponse(res, {
    success: true,
    statusCode: httpStatus.OK,
    meta: result.meta,
    data: result.result,
    message: 'Users All are requered successful!!',
  });
});

const getUserById = catchAsync(async (req: Request, res: Response) => {
  const result = await userService.getUserById(req.params.id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'User fetched successfully',
    data: result,
  });
});

const getMyProfile = catchAsync(async (req: Request, res: Response) => {
  console.log("get my profile ->>> ", req?.user?.userId)
  const { fields } = req.query as { fields?: string };
  const result = await userService.getMyProfile(req?.user?.userId, fields);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'profile fetched successfully',
    data: result,
  });
});

const getAllUsersOverview = catchAsync(async (req, res) => {
  console.log("get all user overviewo _>>>> ");
  const { userId } = req.user;
  // Default to the current year if the 'year' query parameter is not provided
  const year = req.query.year ? parseInt(req.query.year as string) : new Date().getFullYear();

  // Ensure the year is valid
  if (isNaN(year)) {
    sendResponse(res, {
      statusCode: httpStatus.BAD_REQUEST,
      success: false,
      message: 'Invalid year parameter.',
      data: null,
    });
  }

  const result = await userService.getUsersOverview(userId, year)
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'get all User overview fetched successfully',
    data: result,
  });
});

const updateMyProfile = catchAsync(async (req: Request, res: Response) => {
  if (req?.file) {
    req.body.profileImage = storeFile('profile', req?.file?.filename);
  }

  const result = await userService.updateMyProfile(req?.user?.userId, req.body);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'profile updated successfully',
    data: result,
  });
});



const deleteMyAccount = catchAsync(async (req: Request, res: Response) => {
  const result = await userService.deleteMyAccount(req.user?.userId);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Je account is permanent verwijderd.',
    data: result,
  });
});

const completeProfileStatus = catchAsync(async (req: Request, res: Response) => {
  console.log(req.user.userId, "check user id");
  const result = await User.findById(new mongoose.Types.ObjectId(req.user.userId)).select('isProfileComplete');

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: `profile complete status retrieved successfully`,
    data: result,
  });
});
const guardCompleteProfile = catchAsync(async (req: Request, res: Response) => {
  if (req.files && Object.keys(req?.files).length > 0) {
    try {
      // Use storeFiles to process all uploaded files
      const filePaths = storeFiles(
        'profile',
        req.files as { [fieldName: string]: Express.Multer.File[] },
      );

      if (filePaths.profileImage && filePaths.profileImage.length > 0) {
        req.body.profileImage = filePaths.profileImage[0];
      }
      if (filePaths.ndLicenseDocuments && filePaths.ndLicenseDocuments.length > 0) {
        req.body.ndLicenseDocuments = filePaths.ndLicenseDocuments;
      }
      if (filePaths.diplomaDocuments && filePaths.diplomaDocuments.length > 0) {
        req.body.diplomaDocuments = filePaths.diplomaDocuments;
      }


    } catch (error: any) {
      console.error('Error processing files:', error.message);
      return sendResponse(res, {
        statusCode: httpStatus.BAD_REQUEST,
        success: false,
        message: 'Failed to process uploaded files',
        data: null,
      });
    }
  }
  const result = await userService.guardCompleteProfile(req.user.userId, req.body);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'profile complete status retrieved successfully',
    data: result,
  });
});
const clientCompleteProfile = catchAsync(async (req: Request, res: Response) => {
  if (req.files && Object.keys(req?.files).length > 0) {
    try {
      // Use storeFiles to process all uploaded files
      const filePaths = storeFiles(
        'profile',
        req.files as { [fieldName: string]: Express.Multer.File[] },
      );

      if (filePaths.profileImage && filePaths.profileImage.length > 0) {
        req.body.profileImage = filePaths.profileImage[0];
      }
      if (filePaths.companyProfileImage && filePaths.companyProfileImage.length > 0) {
        req.body.companyProfileImage = filePaths.companyProfileImage[0];
      }
      if (filePaths.companyDocuments && filePaths.companyDocuments.length > 0) {
        req.body.companyDocuments = filePaths.companyDocuments;
      }


    } catch (error: any) {
      console.error('Error processing files:', error.message);
      return sendResponse(res, {
        statusCode: httpStatus.BAD_REQUEST,
        success: false,
        message: 'Failed to process uploaded files',
        data: null,
      });
    }
  }
  const result = await userService.clientCompleteProfile(req.user.userId, req.body);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'profile complete status retrieved successfully',
    data: result,
  });
});
const clientRequestForOrganizationVerification = catchAsync(async (req: Request, res: Response) => {
  if (req.files && Object.keys(req?.files).length > 0) {
    try {
      // Use storeFiles to process all uploaded files
      const filePaths = storeFiles(
        'profile',
        req.files as { [fieldName: string]: Express.Multer.File[] },
      );

      if (filePaths.companyDocuments && filePaths.companyDocuments.length > 0) {
        req.body.companyDocuments = filePaths.companyDocuments;
      }else{
        throw new AppError( httpStatus.BAD_REQUEST, 'Company documents are required for organization verification');
      }
      if (filePaths.companyProfileImage && filePaths.companyProfileImage.length > 0) {
        req.body.companyProfileImage = filePaths.companyProfileImage[0];
      }else{
        throw new AppError( httpStatus.BAD_REQUEST, 'Company profile image is required for organization verification');
      }


    } catch (error: any) {
      console.error('Error processing files:', error.message);
      return sendResponse(res, {
        statusCode: httpStatus.BAD_REQUEST,
        success: false,
        message: 'Failed to process uploaded files',
        data: null,
      });
    }
  }
  const result = await userService.clientRequestForOrganizationVerification(req.user.userId, req.body);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'profile complete status retrieved successfully',
    data: result,
  });
});
const updateCompanyProfile = catchAsync(async (req: Request, res: Response) => {
  if (req.files && Object.keys(req?.files).length > 0) {
    try {
      // Use storeFiles to process all uploaded files
      const filePaths = storeFiles(
        'profile',
        req.files as { [fieldName: string]: Express.Multer.File[] },
      );

      if (filePaths.companyDocuments && filePaths.companyDocuments.length > 0) {
        req.body.companyDocuments = filePaths.companyDocuments;
      }


    } catch (error: any) {
      console.error('Error processing files:', error.message);
      return sendResponse(res, {
        statusCode: httpStatus.BAD_REQUEST,
        success: false,
        message: 'Failed to process uploaded files',
        data: null,
      });
    }
  }
  const result = await userService.updateCompanyProfile(req.user.userId, req.body);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'update company profile successfully',
    data: result,
  });
});
const getUserProfile = catchAsync(async (req: Request, res: Response) => {

  const result = await userService.getUserProfile(req.user.userId);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: `User profile fetched successfully`,
    data: result,
  });
});
const checkVerifiedStatus = catchAsync(async (req: Request, res: Response) => {
  const token = req.headers?.token as string;
  const result = await userService.checkVerifiedStatus(token);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: `User verified status fetched successfully`,
    data: result,
  });
});
const updateUserActiveStatus = catchAsync(async (req: Request, res: Response) => {

  const result = await userService.updateUserActiveStatus(req.user.userId);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: `User active status updated successfully`,
    data: result,
  });
});
const fcmTokenSetOrRemove = catchAsync(async (req: Request, res: Response) => {
  const { userId } = req?.user
  const { fcmToken } = req.body // fcm token set or remove
  const status = req.query?.status  // set
  const subscriptionStatus = userService.fcmTokenSetOrRemove(userId, fcmToken, status as string);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'set or remove fcm token successfully',
    data: subscriptionStatus,
  });
});
export const userController = {
  createUser,
  userCreateVerification,
  guardCompleteProfile,
  clientCompleteProfile,
  getUserById,
  getMyProfile,
  updateMyProfile,
  deleteMyAccount,
  getAllUsers,
  getAllUsersOverview,
  completeProfileStatus,
  getUserProfile,
  checkVerifiedStatus,
  clientRequestForOrganizationVerification,
  updateCompanyProfile,
  createUserWithGoogle,
  createUserWithApple,
  updateUserActiveStatus,
  fcmTokenSetOrRemove



};
