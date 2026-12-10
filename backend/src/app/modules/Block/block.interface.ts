import { Model, Types } from 'mongoose';

export interface IBlock {
  blockerId: Types.ObjectId;
  blockedId: Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface BlockModel extends Model<IBlock> {}
