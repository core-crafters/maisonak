import { z } from 'zod';

const professionalTextZodSchema = z.object({
    body: z.object({
        text: z
            .string()
            .nonempty({ message: 'Text is required' })
    }),
});

export const openaiValidations = {
    professionalTextZodSchema,
};
