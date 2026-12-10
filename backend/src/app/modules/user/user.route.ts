import { Router } from 'express';
import auth, { authForCompleteProfile } from '../../middleware/auth';
import fileUpload from '../../middleware/fileUpload';
import parseData from '../../middleware/parseData';
import validateRequest from '../../middleware/validateRequest';
import { resentOtpValidations } from '../otp/otp.validation';
import { userController } from './user.controller';
import { userValidation } from './user.validation';
import { USER_ROLE } from './user.constants';
import { authValidation } from '../auth/auth.validation';
import { authControllers } from '../auth/auth.controller';
const upload = fileUpload('./public/uploads/profile');

export const userRoutes = Router();
// const anyVariableName (like profileUpload ) = fileUpload('./public/uploads/folderName');

userRoutes
  .post(
    '/create',
    validateRequest(userValidation?.userValidationSchema),
    userController.createUser,
  )

  .post(
    '/create-user-verify-otp',
    validateRequest(resentOtpValidations.verifyOtpZodSchema),
    userController.userCreateVerification,
  )
  .post('/create-google-user', validateRequest(userValidation.userValidationForGoogleSchema), userController.createUserWithGoogle)
  .post('/create-apple-user',
    validateRequest(userValidation.userValidationForGoogleSchema),
    userController.createUserWithApple)
  .patch('/guard-complete-profile',
    authForCompleteProfile(USER_ROLE.GUARD),
    upload.fields([
      { name: 'profileImage', maxCount: 1 },
      { name: 'ndLicenseDocuments', maxCount: 2 },
      { name: 'diplomaDocuments', maxCount: 2 },
    ]),
    parseData(),
    validateRequest(userValidation.guardCompleteProfileSchema),
    userController.guardCompleteProfile)

  .patch('/client-complete-profile',
    authForCompleteProfile(USER_ROLE.CLIENT),
    upload.fields([
      { name: 'profileImage', maxCount: 1 },
      { name: 'companyProfileImage', maxCount: 2 },
      { name: 'companyDocuments', maxCount: 2 },
    ]),
    parseData(),
    validateRequest(userValidation.ClientCompleteProfileSchema),
    userController.clientCompleteProfile)
  .patch('/client-request-for-organization-verification',
    authForCompleteProfile(USER_ROLE.CLIENT),
    upload.fields([
      { name: 'companyDocuments', maxCount: 2 },
      { name: 'companyProfileImage', maxCount: 1 },
    ]),
    parseData(),
    validateRequest(userValidation.clientRequestForOrganizationVerificationSchema),
    userController.clientRequestForOrganizationVerification)


  .get('/get-user-profile', auth(USER_ROLE.GUARD, USER_ROLE.CLIENT, USER_ROLE.ADMIN), userController.getUserProfile)
  .get('/check-verified', userController.checkVerifiedStatus)
  .delete(
    '/delete-my-account',
    authForCompleteProfile(USER_ROLE.GUARD, USER_ROLE.CLIENT),
    userController.deleteMyAccount,
  )
userRoutes.get(
  '/get-my-profile',
  auth(USER_ROLE.GUARD, USER_ROLE.CLIENT, USER_ROLE.ADMIN, USER_ROLE.SUPER_ADMIN),
  userController.getMyProfile,
);
userRoutes.patch(
  '/update-my-profile',
  auth(USER_ROLE.GUARD, USER_ROLE.CLIENT, USER_ROLE.ADMIN, USER_ROLE.SUPER_ADMIN),
  upload.single('image'),
  parseData(),
  validateRequest(userValidation.updateProfileSchema),
  userController.updateMyProfile,
)
userRoutes.patch(
  '/update-company-profile',
  auth(USER_ROLE.CLIENT),
  upload.fields([
    { name: 'companyDocuments', maxCount: 2 },
  ]),
  parseData(),
  validateRequest(userValidation.updateCompanyProfileSchema),
  userController.updateCompanyProfile,
)

userRoutes.patch('/update-user-active-status', auth(USER_ROLE.GUARD), userController.updateUserActiveStatus)

  .post(
    '/set-or-remove-fcm-token',
    validateRequest(userValidation?.fcmTokenValidationSchema),
    auth(USER_ROLE.GUARD, USER_ROLE.CLIENT, USER_ROLE.ADMIN, USER_ROLE.SUPER_ADMIN),
    userController.fcmTokenSetOrRemove,
  )



