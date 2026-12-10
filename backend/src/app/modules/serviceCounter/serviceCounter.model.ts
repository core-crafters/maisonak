import { Schema, model } from "mongoose";

interface IServiceCounter {
  name: string;
  seq: number;
}

const counterSchema = new Schema<IServiceCounter>({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  seq: {
    type: Number,
    default: 1000,
  },
});

const ServiceCounter = model<IServiceCounter>("ServiceCounter", counterSchema);
export default ServiceCounter;