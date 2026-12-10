import config from '../config';
import { USER_ROLE } from '../modules/user/user.constants';
import { User } from '../modules/user/user.models';
import { setAdminData } from './adminStore';


const createDefaultAdmin = async () => {
  if (!config.admin_email || !config.admin_password) {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be configured');
  }

  const existingUser = await User.findOne({ email: config.admin_email })
    .setOptions({ ignoreDeleted: true });

  if (existingUser) {
    if (existingUser.role !== USER_ROLE.SUPER_ADMIN) {
      existingUser.role = USER_ROLE.ADMIN;
      existingUser.isVerifiedByAdmin = true;
      existingUser.hasCompletedProfile = true;
      if (existingUser.adminCommitionPercentage == null) {
        existingUser.adminCommitionPercentage = 5;
      }
      await existingUser.save();
    }
    setAdminData(existingUser);
    return;
  }

  const result = await User.create({
    fullName: 'Admin',
    email: config.admin_email,
    password: config.admin_password,
    role: USER_ROLE.ADMIN,
    isVerifiedByAdmin: true,
    hasCompletedProfile: true,
    adminCommitionPercentage: 5,
  });
  setAdminData(result);
};

export default createDefaultAdmin;
