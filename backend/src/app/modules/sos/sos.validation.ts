import { z } from "zod";

export const sosSchema = z.object({
    body: z.object({
        title: z
            .string()
            .min(1, { message: "Title is required" }),

        description: z
            .string().optional()
            .default(""),

        rate: z
            .number()
            .nonnegative({ message: "Rate cannot be negative" })
            .default(0)
    }),
});


const createEmergencyServiceSchema = z.object({
    body: z.object({
        sosId: z.string({ message: "Ad-hoc request type ID is required" }),
        guardIds: z.array(z.string()).optional().default([]),
        location: z.object({
            address: z.string(),
            location: z.object({
                type: z.string().optional(),
                coordinates: z
                    .tuple([z.number(), z.number()]) // [lng, lat]
            }),
        }),
        liveLocationURL: z.string().url().optional().default(""),
        status: z
            .enum(["pending", "active", "completed", "cancelled"])
            .optional()
            .default("pending"),
    }),
});



export const sosValidation = {
    sosSchema,
    createEmergencyServiceSchema
}









