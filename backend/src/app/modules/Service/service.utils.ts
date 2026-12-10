import AppError from "../../error/AppError"
import { IJwtPayload } from "../auth/auth.interface"
import { DutyReport } from "../DutyReport/dutyReport.model"
import { dutyReportService } from "../DutyReport/dutyReport.service"
import Rating from "../Rating/rating.model"
import { USER_ROLE } from "../user/user.constants"
import { User } from "../user/user.models"
import { SERVICE_STATUS } from "./service.constant"
import Service from "./service.model"
import httpStatus from "http-status"
import { Block } from "../Block/block.model"

// export const getServiceDetailsForGuard = async (guardId: string, serviceId: string) => {
//     const serviceData = await Service.findById(serviceId).populate([
//         { path: 'guardId', select: 'profileImage fullName address' },
//         { path: 'clientId', select: 'profileImage fullName isVerifiedOrganization averageRating totalRating address' },
//     ]).lean()
//     if (!serviceData) {
//         throw new AppError(httpStatus.NOT_FOUND, 'Service not found')
//     }
//     // Check if the guardId exists in the guardId array
//     const isGuardAssigned = serviceData.guardId.some(
//         (g: any) => g._id.toString() === guardId
//     );

//     if (!isGuardAssigned) {
//         throw new AppError(httpStatus.FORBIDDEN, 'You are not assigned to this service');
//     }
//     const user={role:'guard',userId:guardId}
//     const dutyReport = await dutyReportService.getDutyReportByServiceId(user as any,serviceId,{});
//     const getReview =await  Rating.find({serviceId}).lean()
//      const result={
//         ...serviceData,
//         dutyReport:dutyReport.data || [],
//         reviews:getReview || []
//      } 

//     return result
// }

export const getServiceDetailsForGuard = async (
  guardId: string,
  serviceId: string
) => {
  // Authorization at DB level
  const serviceData = await Service.findOne({
    _id: serviceId,
    guardId: guardId, // works if guardId is array of ObjectId
  })
    .populate([
      { path: 'guardId', select: 'profileImage fullName address' },
      {
        path: 'clientId',
        select:
          'profileImage fullName isVerifiedOrganization averageRating totalRating address',
      },
    ])
    .lean();

  if (!serviceData) {
    throw new AppError(
      httpStatus.FORBIDDEN,
      'You are not assigned to this service'
    );
  }

  const user = { role: 'guard', userId: guardId };

  // Parallel execution
  const dutyReportPromise =
    dutyReportService.getDutyReportByServiceId(user as any, serviceId, {});

  console.log('serviceData.status:', guardId, serviceId);
  const clientReviewPromise =
    serviceData.status === SERVICE_STATUS.COMPLETE
      ? Rating.find({ serviceId, ratee: guardId }).populate([
        { path: 'ratee', select: 'profileImage fullName' },
        { path: 'rater', select: 'profileImage fullName' }
      ]).lean()
      : Promise.resolve([]);
  const guardReviewPromise =
    serviceData.status === SERVICE_STATUS.COMPLETE
      ? Rating.find({ serviceId, rater: guardId }).populate([
        { path: 'ratee', select: 'profileImage fullName' },
        { path: 'rater', select: 'profileImage fullName' }
      ]).lean()
      : Promise.resolve([]);

  const [dutyReport, clientReview, guardReview] = await Promise.all([
    dutyReportPromise,
    clientReviewPromise,
    guardReviewPromise,
  ]);

  return {
    ...serviceData,
    dutyReport: dutyReport?.data || [],
    reviews: {
      clientReview,
      guardReview
    },
  };
};
export const getServiceDetailsForClient = async (
  clientId: string,
  serviceId: string
) => {
  const serviceData = await Service.findById(serviceId)
    .populate([
      { path: 'guardId', select: 'profileImage fullName averageRating totalRating address' },
      { path: 'clientId', select: 'profileImage fullName isVerifiedOrganization averageRating totalRating address' },
    ])
    .lean();

  if (!serviceData) {
    throw new AppError(httpStatus.NOT_FOUND, 'Service not found');
  }

  if (clientId !== serviceData.clientId._id.toString()) {
    throw new AppError(httpStatus.FORBIDDEN, 'You are not assigned to this service');
  }

  const user = { role: 'client', userId: clientId };

  const dutyReportPromise =
    dutyReportService.getDutyReportByServiceId(user as any, serviceId, {});

  const clientReviewsPromise =
    serviceData.status === SERVICE_STATUS.COMPLETE
      ? Rating.find({ serviceId, rater: clientId }).populate([
        { path: 'ratee', select: 'profileImage fullName' },
        { path: 'rater', select: 'profileImage fullName' }
      ]).lean()
      : Promise.resolve([]);
  const guardReviewsPromise =
    serviceData.status === SERVICE_STATUS.COMPLETE
      ? Rating.find({ serviceId, ratee: clientId }).populate([
        { path: 'ratee', select: 'profileImage fullName' },
        { path: 'rater', select: 'profileImage fullName' }
      ]).lean()
      : Promise.resolve([]);

  const [dutyReport, clientReview, guardReview] = await Promise.all([
    dutyReportPromise,
    clientReviewsPromise,
    guardReviewsPromise,
  ]);

  return {
    ...serviceData,
    dutyReport: dutyReport?.data || [],
    reviews: {
      clientReview,
      guardReview,
    },
  };
};

export const getAvailableNearbyGuardsForMultiBooking = async (
  lat: number,
  lng: number,
  startDate: Date,
  endDate: Date,
  guardServiceCategory: string,
  radiusInKm = 10,
  clientId?: string,
) => {

  const radiusInRadians = radiusInKm / 6378.1;

  const blockedGuardIds = clientId
    ? (await Block.find({
        $or: [{ blockerId: clientId }, { blockedId: clientId }],
      }).select('blockerId blockedId').lean()).map((row) =>
        row.blockerId.toString() === clientId ? row.blockedId : row.blockerId,
      )
    : [];

  // 1️⃣ Nearby Guards
  const nearbyGuards = await User.find({
    _id: { $nin: blockedGuardIds },
    role: USER_ROLE.GUARD,
    hasGuardNdLicense: true,
    isVerifiedByAdmin: true,
    guardServices: guardServiceCategory,
    isBlocked: false,
    // isUserActive: true,
    'address.location': {
      $geoWithin: { $centerSphere: [[lng, lat], radiusInRadians] }
    }
  })
    .select('_id address')
    .lean();

  if (!nearbyGuards.length) return [];

  const guardIds = nearbyGuards.map(g => g._id);

  // 2️⃣ Check guard already booked in same date range
  const busyServices = await Service.find({
    guardId: { $in: guardIds },
    status: { $in: [ "to_confirm", "payment", "start"] },
    $or: [
      {
        startDate: { $lte: endDate },
        endDate: { $gte: startDate }
      }
    ]
  }).select('guardId').lean();

  const busyGuardIds = new Set(
    busyServices.flatMap(s => s.guardId.map(id => id.toString()))
  );

  // 3️⃣ remove busy guards
  const availableGuards = nearbyGuards.filter(
    g => !busyGuardIds.has(g._id.toString())
  );

  return availableGuards;
};