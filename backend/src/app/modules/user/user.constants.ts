export const USER_ROLE = {
  ADMIN: 'admin',
  SUPER_ADMIN: 'super_admin',
  GUARD: 'guard',
  CLIENT: 'client',
} as const;


export type USER_ROLE_INTERFACE = typeof USER_ROLE[keyof typeof USER_ROLE];
export const USER_ROLE_ENUM = Object.values(USER_ROLE);

export const gender = {
  MALE: 'male',
  FEMALE: 'female',
  OTHER: 'other',
  NO:"N/A"
} as const;

export type GENDER_INTERFACE = typeof gender[keyof typeof gender];
export const GENDER_ENUM = Object.values(gender);


export const GUARD_SERVICE_TYPES = {
  EVENT_SECURITY: 'event-security',
  HOME_SECURITY: 'home-security',
  PERSONAL_ESCORT: 'personal-escort',
  BUSINESS_GUARD: 'business-guard',
} as const;

export type GUARD_SERVICE_TYPES_INTERFACE = typeof GUARD_SERVICE_TYPES[keyof typeof GUARD_SERVICE_TYPES];
export const GUARD_SERVICE_TYPES_ENUM = Object.values(GUARD_SERVICE_TYPES);