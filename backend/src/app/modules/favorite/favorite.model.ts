import { Schema, model } from "mongoose";
import { IFavorite } from "./favorite.interface";


const favoriteSchema = new Schema<IFavorite>(
    {
       clientId:{
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
       },
       favoriteUserIds:{
        type:[Schema.Types.ObjectId],
        ref: 'User',
        default: [],
       }
    },
    {
        timestamps: true,
    }
);
favoriteSchema.index({ clientId: 1 }, { unique: true });


export const Favorite = model<IFavorite>("Favorite", favoriteSchema);