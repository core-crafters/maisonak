import { z } from 'zod';
import { GUARD_SERVICE_TYPES_ENUM, GUARD_SERVICE_TYPES_INTERFACE, USER_ROLE } from './user.constants';

const userValidationSchema = z.object({
  body: z.object({
    password: z.string().min(6, { message: 'Password must be at least 6 characters long' }),
    email: z.string({ message: 'Invalid email address' }),
    role: z.enum([USER_ROLE.CLIENT, USER_ROLE.GUARD] as [string, ...string[]], { message: 'Invalid role' }),
    isOrganizationProfile: z.boolean().optional(),
  }),
});
const userValidationForGoogleSchema = z.object({
  body: z.object({
    accessToken: z.string().nonempty({ message: 'Access Token is required!' }),
    role: z.enum([USER_ROLE.CLIENT, USER_ROLE.GUARD] as [string, ...string[]], { message: 'Invalid role' }),
    isOrganizationProfile: z.boolean().optional(),
    fullName:z.string().optional()
  }),
});
export const guardServiceTypeSchema = z.union(
  GUARD_SERVICE_TYPES_ENUM.map(value => z.literal(value)) as [
    z.ZodLiteral<GUARD_SERVICE_TYPES_INTERFACE>,
    ...z.ZodLiteral<GUARD_SERVICE_TYPES_INTERFACE>[]
  ]
);

const guardCompleteProfileSchema = z.object({
  body: z.object({
    // ===== Common required fields =====
    profileImage: z.string().optional(),
    fullName: z.string().min(1, 'Full name is required'),
    about: z.string().optional(),
    phoneCode: z.string().min(1, 'Phone code is required'),
    phone: z.string().min(6, 'Phone number is required'),
    dob: z.string({ message: 'Date of birth is required' }),
    yearsOfExperience: z.number().int().nonnegative(),
    gender: z.enum(['male', 'female', 'other']),
    guardServices: z
      .array(guardServiceTypeSchema)
      .min(1, 'At least one guard service is required'),
    hasGuardNdLicense: z.boolean(),
    ndLicenseNumber: z.string(),
    ndLicenseDocuments: z.array(z.string()).optional(),
    diplomaDocuments: z.array(z.string()).optional(),
  }),
});

const ClientCompleteProfileSchema = z.object({
  body: z.object({
    fullName: z.string().min(1, 'Full name is required'),
    phoneCode: z.string().min(1, 'Phone code is required'),
    phone: z.string().min(6, 'Phone number is required'),
    dob: z.string({ message: 'Date of birth is required' }),
    gender: z.enum(['male', 'female', 'other']),
    profileImage: z.string().optional(),
    companyName: z.string().optional(),
    companyPhoneCode: z.string().optional(),
    companyPhone: z.string().optional(),
    companyEmail: z.string().optional(),
    address: z.unknown().optional(),
    companyDocuments: z.array(z.string()).optional(),
  }),
});
const clientRequestForOrganizationVerificationSchema = z.object({
  body: z.object({
    companyName: z.string(),
    companyPhoneCode: z.string(),
    companyPhone: z.string(),
    companyEmail: z.string(),
    address: z.unknown()
  }),
});
const updateCompanyProfileSchema = z.object({
  body: z.object({
    companyName: z.string().optional(),
    companyPhoneCode: z.string().optional(),
    companyPhone: z.string().optional(),
    companyEmail: z.string().optional(),
    address: z.unknown().optional(),
  }),
});


const updateProfileSchema = z.object({
  body: z.object({
    fullName: z.string().min(1, 'Full name is required').optional(),
    about: z.string().optional(),
    phoneCode: z.string().min(1, 'Phone code is required').optional(),
    phone: z.string().min(6, 'Phone number is required').optional(),
    dob: z.string({ message: 'Date of birth is required' }).optional(),
    yearsOfExperience: z.number().int().nonnegative().optional(),
    gender: z.enum(['male', 'female', 'other']).optional(),
    address: z.unknown().optional(),
  }),
});

const fcmTokenValidationSchema = z.object({
  body: z.object({
    fcmToken: z.string().optional(),
  }),
})

export const userValidation = {
  userValidationSchema,
  guardCompleteProfileSchema,
  ClientCompleteProfileSchema,
  clientRequestForOrganizationVerificationSchema,
  updateProfileSchema,
  updateCompanyProfileSchema,
  userValidationForGoogleSchema,
  fcmTokenValidationSchema
};
