import z from "zod";

export const createMultiServiceSchema = z.object({
  guardServiceCategory: z.string(),
  isMultiBooking: z.boolean().optional(),
  totalGuards: z.number().min(1),

  startDate: z.string(),
  endDate: z.string(),
  startTime: z.string(),
  endTime: z.string(),

  perHourRate: z.number().min(0),
  perDayTotalHours: z.number().min(1),
  totalDays: z.number().min(1),

  location: z.object({
    address: z.string(),
    location: z.object({
      type: z.string().optional(),
      coordinates: z
        .tuple([z.number(), z.number()]) // [lng, lat]
    }),
  }),
  extraNote: z.string().optional(),
  
});



export const updateServiceCategoryZodSchema = z.object({
  body: z.object({
    categoryIcon: z.string().trim().optional(),
    title: z.string().trim().optional(),
    description: z.string().trim().optional(),
    isActive: z.boolean().optional(),
  }),
});