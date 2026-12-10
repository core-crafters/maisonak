import { z } from "zod";

const updateSettingValidationSchema = z.object({
  body: z.object({
    privacyPolicy: z.string().optional(),
    termsAndService: z.string().optional(),
  })
});

export const settingValidation = {
  updateSettingValidationSchema,
};
