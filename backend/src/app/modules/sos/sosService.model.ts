import { model, Schema } from "mongoose";
import { ISOSService } from "./sos.interface";
import { AddressSchema } from "../../utils/locationWithLatLan";



const EmergencyServiceSchema = new Schema<ISOSService>(
    {
        sosId: {
            type: Schema.Types.ObjectId,
            ref: 'SOS',
            required: true
        },
        guardIds: {
            type: [Schema.Types.ObjectId],
            ref: 'User',
            default: []
        },
        clientId: {
            type: Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        description:{
            type: String,
            default: ""
        },
        location: {
            type: AddressSchema,
            required: true
        },
        liveLocationURL: {
            type: String,
            default: ""
        },
        status: {
            type: String,
            enum: ["pending", "active", "completed", "cancelled"],
            default: "pending"
        }
    },
    {
        timestamps: true,
    }

);




export const EmergencyService = model<ISOSService>("EmergencyService", EmergencyServiceSchema);