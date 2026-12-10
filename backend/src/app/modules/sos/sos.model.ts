import { model, Schema } from "mongoose";
import { ISOS  } from "./sos.interface";

const sosSchema = new Schema<ISOS>(
    {
        title: {
            type: String,
            required: [true, "Title is required"]
        },
        description: {
            type: String,
            default: ""
        },
        rate: {
            type: Number,
            default: 0
        },
        icon: {
            type: String,
            required: [true, "icon is required"]
        },
    },
    {
        timestamps: true,
    }

);




export const SOS = model<ISOS>("SOS", sosSchema);