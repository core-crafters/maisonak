import mongoose, { Types } from "mongoose";
import AppError from "../../error/AppError";
import { IJwtPayload } from "../auth/auth.interface";
import Service from "../Service/service.model";
import { USER_ROLE } from "../user/user.constants";
import httpStatus from "http-status";
import { Chat } from "../Message/chat.model";
import { LeaveOrKickFromService } from "./leaveOrKickFromService.model";

const kickFromService = async (
  user: IJwtPayload,
  serviceId: string,
  payload: { guardId?: string; reason?: string; description?: string }
) => {
  if (!payload.guardId) {
    throw new AppError(httpStatus.BAD_REQUEST, "Guard ID is required");
  }

  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const service = await Service.findById(serviceId)
      .select("clientId leaveOrKickUserIds groupChatId")
      .session(session);

    if (!service) {
      throw new AppError(httpStatus.NOT_FOUND, "Service not found");
    }

    // Authorization check
    if (service.clientId.toString() !== user.userId) {
      throw new AppError(
        httpStatus.FORBIDDEN,
        "You are not authorized to kick from this service"
      );
    }

    const guardObjectId = new Types.ObjectId(payload.guardId);

    const alreadyRemoved = service.leaveOrKickUserIds?.some((id) =>
      id.equals(guardObjectId)
    );

    if (alreadyRemoved) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "This guard has already left or been removed"
      );
    }

    // Atomic update (no duplicate risk)
    await Service.updateOne(
      { _id: serviceId },
      {
        $addToSet: { leaveOrKickUserIds: guardObjectId },
      },
      { session }
    );

    await LeaveOrKickFromService.create(
      [
        {
          serviceId: service._id,
          clientId: service.clientId,
          guardId: guardObjectId,
          reason: payload.reason || "No reason provided",
          description: payload.description || "",
          isLeaveFromService: false,
          status: "pending",
        },
      ],
      { session }
    );

    if (service.groupChatId) {
      await Chat.updateOne(
        { _id: service.groupChatId },
        {
          $pull: {
            participants: guardObjectId,
            isVisibleFor: guardObjectId,
          },
        },
        { session }
      );
    }

    await session.commitTransaction();
    session.endSession();

    return { success: true };
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};
const leaveFromService = async (
  user: IJwtPayload,
  serviceId: string,
  payload: { reason: string; description: string }
) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const service = await Service.findById(serviceId)
      .select("guardId leaveOrKickUserIds clientId groupChatId")
      .session(session);

    if (!service) {
      throw new AppError(httpStatus.NOT_FOUND, "Service not found");
    }

    const userObjectId = new Types.ObjectId(user.userId);

    const isGuard = service.guardId?.some((id) =>
      id.equals(userObjectId)
    );

    if (!isGuard) {
      throw new AppError(
        httpStatus.FORBIDDEN,
        "You are not authorized to leave this service"
      );
    }

    const alreadyLeft = service.leaveOrKickUserIds?.some((id) =>
      id.equals(userObjectId)
    );

    if (alreadyLeft) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "You have already left or been removed from this service"
      );
    }

    await Service.updateOne(
      { _id: serviceId },
      {
        $addToSet: { leaveOrKickUserIds: userObjectId },
      },
      { session }
    );

    await LeaveOrKickFromService.create(
      [
        {
          serviceId: service._id,
          clientId: service.clientId,
          guardId: userObjectId,
          reason: payload.reason || "No reason provided",
          description: payload.description || "",
          isLeaveFromService: true,
          status: "pending",
        },
      ],
      { session }
    );

    if (service.groupChatId) {
      await Chat.updateOne(
        { _id: service.groupChatId },
        {
          $pull: {
            participants: userObjectId,
            isVisibleFor: userObjectId,
          },
        },
        { session }
      );
    }

    await session.commitTransaction();
    session.endSession();

    return { success: true };
  } catch (error) {
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};
export const leaveOrKickFromServiceService = { kickFromService, leaveFromService };