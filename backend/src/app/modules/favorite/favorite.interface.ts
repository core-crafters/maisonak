import { Document, Types } from "mongoose";

export interface IFavorite extends Document {
  clientId: Types.ObjectId;
  favoriteUserIds: Types.ObjectId[];
  createdAt?: Date;
  updatedAt?: Date;
}