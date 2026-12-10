import AppError from "../../error/AppError";
import { User } from "../user/user.models";
import httpStatus from "http-status";
import { ICreateAdmin } from "./admin.interface";
import { USER_ROLE } from "../user/user.constants";
import { adminPasswordSendByEmail } from "../../utils/emailNotification";
import { generateRandomPassword } from "../../utils/adminPasswordGenerator";
import QueryBuilder from "../../builder/QueryBuilder";
import { IJwtPayload } from "../auth/auth.interface";
import { Block } from "../Block/block.model";

const blockedUser = async (userData: IJwtPayload, targetId: string) => {
  const singleUser = await User.findById(targetId);
  if (!singleUser) {
    throw new AppError(httpStatus.NOT_FOUND, 'User not found');
  }


  if (singleUser.role === USER_ROLE.SUPER_ADMIN) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      'You cannot delete another super admin or yourself.',
    );
  }

  let status = !singleUser.isBlocked;
  const user = await User.findByIdAndUpdate(
    targetId,
    { isBlocked: status },
    { new: true },
  );

  if (!user) {
    throw new AppError(httpStatus.BAD_REQUEST, 'User blocking failed! Please try again.');
  }

  return { status, user };
};
const deleteUser = async (userData: IJwtPayload, targetId: string) => {
  const user = await User.findById(targetId);
  if (!user) throw new Error('User not found');
  if (user.role === USER_ROLE.ADMIN || user.role === USER_ROLE.SUPER_ADMIN) {
    throw new AppError(
      httpStatus.NOT_FOUND,
      'You cannot delete another admin or yourself.',
    );
  }
  if (userData.role !== USER_ROLE.ADMIN && userData.role !== USER_ROLE.SUPER_ADMIN) {
    const updatedUser = await User.findByIdAndUpdate(
      targetId,
      { isDeleted: true },
      { new: true },
    );
    return updatedUser;
  }
  const deletedUser = await User.findByIdAndDelete(targetId);
  await Block.deleteMany({
    $or: [{ blockerId: targetId }, { blockedId: targetId }],
  });
  return deletedUser;


};

const createNewAdmin = async (payload: ICreateAdmin) => {
  const checkAdmin = await User.isUserExist(payload.email);
  if (checkAdmin) {
    throw new AppError(httpStatus.BAD_REQUEST, 'User already exist!!');
  }
  const oneTimePasswordCreate = generateRandomPassword();
  const user = await User.create({ ...payload, role: USER_ROLE.ADMIN, isVerifiedByAdmin: true, password: oneTimePasswordCreate });
  await adminPasswordSendByEmail({
    sentTo: payload.email,
    subject: 'Your default password',
    password: oneTimePasswordCreate
  });
  return user;
}
const getAdminLists = async (query: any) => {
  // const admins = await User.find({ role: USER_ROLE.ADMIN, isDeleted: false }).select('-password -passwordChangedAt -isDeleted -isBlocked -loginWth -isVerifiedByAdmin -__v -updatedAt');
  const adminQuery = new QueryBuilder(User.find({ role: USER_ROLE.ADMIN, isDeleted: false }), query).paginate().sort().fields();
  const [admins, meta] = await Promise.all([
    adminQuery.modelQuery.lean(),
    adminQuery.countTotal()
  ])
  return { admins, meta };
}

const getAdminCommission = async () => {
  const admin = await User.findOne({ role: USER_ROLE.ADMIN }).setOptions({ ignoreDeleted: true });
  if (!admin) {
    throw new AppError(httpStatus.NOT_FOUND, 'Admin not found');
  }
  return { adminCommitionPercentage: admin.adminCommitionPercentage };
}

const updateAdminCommission = async (adminId: string, adminCommitionPercentage: number) => {
  const admin = await User.findById(adminId);
  if (!admin) {
    throw new AppError(httpStatus.NOT_FOUND, 'Admin not found');
  }
  admin.adminCommitionPercentage = adminCommitionPercentage;
  await admin.save();
  return { adminCommitionPercentage: admin.adminCommitionPercentage };
}
export const adminService = {
  blockedUser,
  deleteUser,
  createNewAdmin,
  getAdminLists,
  getAdminCommission,
  updateAdminCommission
};