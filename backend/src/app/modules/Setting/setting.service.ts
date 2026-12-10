import Setting from "./setting.model";
import { ISetting } from "./setting.interface";

const updateSetting = async (payload: Partial<ISetting>) => {
  // Check if setting already exists
  let setting = await Setting.findOne();

  // If not exist → create new one
  if (!setting) {
    setting = await Setting.create({
      privacyPolicy: payload.privacyPolicy || "",
      termsAndService: payload.termsAndService || "",
    });
    return setting;
  }

  // Update fields dynamically
  if (payload.privacyPolicy !== undefined) {
    setting.privacyPolicy = payload.privacyPolicy;
  }
  if (payload.termsAndService !== undefined) {
    setting.termsAndService = payload.termsAndService;
  }

  await setting.save();
  return setting;
};

const getSetting = async () => {
  let setting = await Setting.findOne();

  // If no setting exists yet, return empty structured data
  if (!setting) {
    setting = await Setting.create({
      privacyPolicy: "",
      termsAndService: "",
    });
  }

  return setting;
};

export default {
  updateSetting,
  getSetting,
};
