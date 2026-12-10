import { model, Schema, Types } from "mongoose";

export interface IServiceCategory {
    categoryIcon: string;
    title: string;
    description?: string;
    isActive: boolean;
    createdAt?: Date;
    updatedAt?: Date;
    categoryKey: string
}

const serviceCategorySchema = new Schema<IServiceCategory>(
    {
        categoryIcon: {
            type: String,
            required: true,
            trim: true,
        },
        categoryKey: {
            type: String,
            required: true,
            trim: true,
            unique: true
        },
        title: {
            type: String,
            required: true,
            trim: true,
        },

        description: {
            type: String,
            default: "",
            trim: true,
        },

        isActive: {
            type: Boolean,
            default: true,
        },
    },
    { timestamps: true }
);

const ServiceCategory = model<IServiceCategory>(
    "ServiceCategory",
    serviceCategorySchema
);

export default ServiceCategory;