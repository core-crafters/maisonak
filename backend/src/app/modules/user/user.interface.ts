import { IAddress } from '../../interface/common.interface';
import { LOGIN_WITH_INTERFACE } from '../auth/auth.constant';
import { USER_ROLE, USER_ROLE_INTERFACE } from './user.constants';
import { HydratedDocument, Model, Schema, Types } from 'mongoose';





export interface TUserCreate {
  appleId?: Types.ObjectId;
  firebaseUid?: string;
  email: string;
  password: string;
  role: USER_ROLE_INTERFACE;
  // common fields for all users start

  fullName?: string;
  dob?: Date | null;
  gender?: string;
  phone: string;
  phoneCode: string;
  profileImage?: string;
  about?: string;

  // common fields for all users end

  // guard specific fields start
  yearsOfExperience?: number;
  guardServices?: string[];
  hasGuardNdLicense?: boolean;
  ndLicenseNumber?: string;
  ndLicenseDocuments?: string[];
  diplomaDocuments?: string[];
  // guard specific fields end

  // client specific fields start
  isOrganizationProfile?: boolean;
  isVerifiedOrganization?: boolean;
  isOrganizationProfileCreteRequestFromNew?: boolean;
  companyProfileImage?: string;
  companyName?: string;
  companyPhone?: string;
  companyPhoneCode?: string;
  companyEmail?: string;
  address?: IAddress;
  companyDocuments?: string[];

  // client specific fields end

  isBlocked?: boolean;
  isVerifiedByAdmin?: boolean;
  hasCompletedProfile: boolean;
  isDeleted?: boolean;
  passwordChangedAt?: Date | null;
  loginWth?: LOGIN_WITH_INTERFACE;
  averageRating?: number;
  totalRating?: number;
  isUserActive?: boolean;
  hasHourlyRate?: boolean;
  reportCount?: number;
  hourlyRates?: {
    guardType: string;
    rate: number;
    keySkills: string[];
    offeredService: string[];
  }[];
  adminCommitionPercentage?: number;

}

export interface TUser extends TUserCreate {
  _id: string;
  fcmToken?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface DeleteAccountPayload {
  password: string;
}


export interface IUserValidationForGoogle {
  accessToken: string;
  role: typeof USER_ROLE.CLIENT | typeof USER_ROLE.GUARD;
  isOrganizationProfile?: boolean;

}
export interface IUserValidationForApple {
  accessToken: string;
  role: typeof USER_ROLE.CLIENT | typeof USER_ROLE.GUARD;
  isOrganizationProfile?: boolean;
  fullName:string

}
export interface UserModel extends Model<TUser> {
  isUserExist(email: string): Promise<TUser>;

  isUserActive(email: string): Promise<TUser>;

  IsUserExistById(id: string): Promise<HydratedDocument<TUser> | null>;

  isPasswordMatched(
    plainTextPassword: string,
    hashedPassword: string,
  ): Promise<boolean>;
}

export interface IAppleAuthPayload {
  appleId: string;
  email?: string;
  name?: string;
  isLogin: boolean;
  role: USER_ROLE_INTERFACE;
  isOrganizationProfile: boolean;
}

export type IPaginationOption = {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
};



