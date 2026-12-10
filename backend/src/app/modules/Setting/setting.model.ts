import { Schema, model } from "mongoose";
import { ISetting } from "./setting.interface";

const settingSchema = new Schema<ISetting>(
  {
    privacyPolicy: {
      type: String,
      default: "",
    },
    termsAndService: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

const Setting = model<ISetting>("Setting", settingSchema);
export default Setting;
