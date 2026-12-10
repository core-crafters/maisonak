import { z } from 'zod';

const createReportZodValidationSchema = z.object({
    body: z.object({
        reportedId: z.string().nonempty({ message: 'Reported user ID is required!' }),
        serviceId: z.string().nonempty({ message: 'Service ID is required!' }).optional(),
        reason: z.string().nonempty({ message: 'Reason is required!' }),
        details: z.string().optional(),
    }),
});

const contentReasons = [
    'Harassment or abuse',
    'Inappropriate or offensive content',
    'Spam or scam',
    'Fake profile or impersonation',
    'Other',
] as const;

const createContentReportZodValidationSchema = z.object({
    body: z.object({
        targetType: z.enum(['user', 'message', 'review']),
        targetId: z.string().nonempty({ message: 'Target ID is required!' }),
        reportedId: z.string().nonempty({ message: 'Reported user ID is required!' }),
        reason: z.enum(contentReasons),
        details: z.string(),
    }),
});

const moderateReportZodValidationSchema = z.object({
    body: z.object({
        action: z.enum(['remove_content', 'restrict_user', 'resolve']),
    }),
});

export const reportValidation = {
    createReportZodValidationSchema,
    createContentReportZodValidationSchema,
    moderateReportZodValidationSchema,
};
