import { z } from 'zod';
import { USER_ROLE } from '../user/user.constants';

const ratingValidationSchema = z.object({
    body: z.object({
        serviceId: z.string().nonempty({ message: 'Ratee ID is required!' }),
        rating: z.number().min(1).max(5),
        comment: z.string().optional(),
    })
})

export const ratingValidations = {
    ratingValidationSchema,
};