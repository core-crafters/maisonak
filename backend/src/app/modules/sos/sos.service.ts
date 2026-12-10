import mongoose from "mongoose";
import { connectedUsers, emergencyServicerNotification } from "../../../socketIo";
import AppError from "../../error/AppError";
import { ISOS } from "./sos.interface"
import { SOS } from "./sos.model";
import { getNearbyUsers } from "./sos.utils";
import { EmergencyService } from "./sosService.model";
import httpStatus from "http-status";
import QueryBuilder from "../../builder/QueryBuilder";
import { isBlockedEitherWay } from "../Block/block.service";

const adminCreateSOS = async (payload: ISOS) => {
    const sos = await SOS.create(payload);
    if (!sos) {
        throw new AppError(500, "Failed to create ad-hoc request type");
    }
    return sos;
}
const adminUpdateSOS = async (sosId: string, payload: ISOS) => {
    const sos = await SOS.findByIdAndUpdate(sosId, payload, { new: true });
    if (!sos) {
        throw new AppError(500, "Failed to update ad-hoc request type");
    }
    return sos;
}
const getSOSList = async () => {
    const sosList = await SOS.find();
    const emergencyCategoryPattern = /medisch|medical|ambulance|brandweer|fire|politie|police|hartaanval|heart attack|eerste hulp|first aid/i;
    return sosList.filter((item) => !emergencyCategoryPattern.test(item.title));
}


const createEmergencyService = async (clientId: string, payload: any) => {

    const checkRunningService = await EmergencyService.findOne({
        clientId,
        status: { $in: ["pending", "active"] }
    });
    const sosCheck = await SOS.findById(payload.sosId);
    if (!sosCheck) {
        throw new AppError(httpStatus.BAD_REQUEST, "Invalid ad-hoc request type");
    }
    if (checkRunningService) {
        throw new AppError(httpStatus.BAD_REQUEST, "You already have an active ad-hoc request");
    }
    const sosService = await EmergencyService.create({
        ...payload,
        clientId
    });
    if (!sosService) {
        throw new AppError(500, "Failed to create ad-hoc request");
    }

    const { coordinates } = sosService.location.location; // [lng, lat]

    // Get nearby users
    const nearbyUsers = await getNearbyUsers(coordinates[1], coordinates[0], 10, clientId);
    console.log("Nearby users found:", nearbyUsers);

    const getServiceDetails = await EmergencyService.findById(sosService._id).populate([
        {
            path: 'sosId',
        },
        {
            path: 'clientId',
            select: 'profileImage fullName'
        }
    ]).lean();
    if (!getServiceDetails) {
        throw new AppError(500, "Failed to get service details");
    }
    await emergencyServicerNotification(nearbyUsers, sosService, getServiceDetails);


};

const guardJoinEmergencyService = async (guardId: string, serviceId: string) => {
    if (!mongoose.Types.ObjectId.isValid(guardId) || !mongoose.Types.ObjectId.isValid(serviceId)) {
        throw new AppError(httpStatus.BAD_REQUEST, "Invalid guardId or serviceId");
    }

    const emergencyService = await EmergencyService.findById(serviceId).select('clientId');
    if (!emergencyService) {
        throw new AppError(httpStatus.NOT_FOUND, "Service not found");
    }
    if (await isBlockedEitherWay(guardId, emergencyService.clientId.toString())) {
        throw new AppError(httpStatus.FORBIDDEN, "You cannot join an ad-hoc request for a blocked user");
    }

    // Atomic update: add guard only if not already present and less than 2 guards
    const updated = await EmergencyService.findOneAndUpdate(
        {
            _id: serviceId,
            guardIds: { $ne: guardId },   // guard hasn't joined yet
            $expr: { $lt: [{ $size: "$guardIds" }, 2] } // less than 2 guards
        },
        { $push: { guardIds: guardId }, status: "active" },
        { new: true }
    );

    if (!updated) {
        // Could be either guard already joined OR service full
        const service = await EmergencyService.findById(serviceId);
        if (!service) throw new AppError(httpStatus.NOT_FOUND, "Service not found");

        if (service.guardIds.includes(guardId as any)) {
            throw new AppError(httpStatus.BAD_REQUEST, "Guard has already joined this service");
        } else if (service.guardIds.length >= 2) {
            throw new AppError(httpStatus.BAD_REQUEST, "This ad-hoc request already has 2 guards");
        }
        throw new AppError(httpStatus.INTERNAL_SERVER_ERROR, "Failed to join service");
    }

    return updated;
};

const guardFetchEmergencyService = async (
    guardId: string,
    AllQuery: Record<string, any>
) => {
    const { status, ...queryData } = AllQuery;

    let statusFilter: string[] = ['active'];

    if (status === 'pending') {
        statusFilter = ['cancelled', 'active'];
    } else if (status === 'completed') {
        statusFilter = ['completed'];
    } else {
        statusFilter = ['cancelled', 'active'];
    }

    const queryBuilder = new QueryBuilder(
        EmergencyService.find({
            guardIds: { $in: [guardId] },
            status: { $in: statusFilter },
        })
            .populate([
                {
                    path: 'sosId',
                },
                {
                    path: 'clientId',
                    select: 'profileImage fullName email',
                },
            ])
            .select('-guardIds'),
        queryData
    )
        .filter()
        .sort()
        .paginate()
        .fields();

    const [result, meta] = await Promise.all([
        queryBuilder.modelQuery,
        queryBuilder.countTotal(),
    ]);

    return {
        meta,
        data: result || [],
    };
};
const clientFetchEmergencyService = async (
    clientId: string,
    AllQuery: Record<string, any>
) => {
    const { status, ...queryData } = AllQuery;

    let statusFilter: string[] = ['active'];

    if (status === 'pending') {
        statusFilter = ['pending', 'active'];
    } else if (status === 'completed') {
        statusFilter = ['completed'];
    } else {
        statusFilter = ['pending', 'active'];
    }

    const queryBuilder = new QueryBuilder(
        EmergencyService.find({
            clientId: clientId,
            status: { $in: statusFilter },
        })
            .populate([
                {
                    path: 'sosId',
                },
                {
                    path: 'guardIds',
                    select: 'profileImage fullName email',
                },

            ]),
        queryData
    )
        .filter()
        .sort()
        .paginate()
        .fields();

    const [result, meta] = await Promise.all([
        queryBuilder.modelQuery,
        queryBuilder.countTotal(),
    ]);

    return {
        meta,
        data: result || [],
    };
};
const adminFetchEmergencyService = async (
  query: Record<string, any>
) => {

  const searchTerm = query?.searchTerm || "";
  const page = Number(query?.page) || 1;
  const limit = Number(query?.limit) || 10;
  const skip = (page - 1) * limit;

  const pipeline: any[] = [];

  // SOS lookup
  pipeline.push({
    $lookup: {
      from: "sos",
      localField: "sosId",
      foreignField: "_id",
      as: "sosId"
    }
  });

  pipeline.push({
    $unwind: {
      path: "$sosId",
      preserveNullAndEmptyArrays: true
    }
  });

  // CLIENT lookup
  pipeline.push({
    $lookup: {
      from: "users",
      localField: "clientId",
      foreignField: "_id",
      as: "clientId"
    }
  });

  pipeline.push({
    $unwind: {
      path: "$clientId",
      preserveNullAndEmptyArrays: true
    }
  });

  // GUARD lookup
  pipeline.push({
    $lookup: {
      from: "users",
      localField: "guardIds",
      foreignField: "_id",
      as: "guardIds"
    }
  });

  // SEARCH
  if (searchTerm) {
    pipeline.push({
      $match: {
        $or: [
          { "sosId.title": { $regex: searchTerm, $options: "i" } },
          { "clientId.fullName": { $regex: searchTerm, $options: "i" } },
          { "clientId.email": { $regex: searchTerm, $options: "i" } },
          { "guardIds.fullName": { $regex: searchTerm, $options: "i" } },
          { "guardIds.email": { $regex: searchTerm, $options: "i" } }
        ]
      }
    });
  }

  // STATUS FILTER
  if (query?.status) {
    pipeline.push({
      $match: { status: query.status }
    });
  }

  // SORT
  pipeline.push({
    $sort: { createdAt: -1 }
  });

  // PAGINATION
  pipeline.push({ $skip: skip });
  pipeline.push({ $limit: limit });

  // SELECT SAME FIELDS AS POPULATE
  pipeline.push({
    $project: {
      "sosId": 1,
      "guardIds.profileImage": 1,
      "guardIds.fullName": 1,
      "guardIds.email": 1,
      "guardIds.phoneCode": 1,
      "guardIds.phone": 1,
      "clientId.profileImage": 1,
      "clientId.fullName": 1,
      "clientId.phone": 1,
      "clientId.email": 1,
      "clientId.phoneCode": 1,
      description: 1,
      location: 1,
      liveLocationURL: 1,
      status: 1,
      createdAt: 1,
      updatedAt: 1
    }
  });

  const result = await EmergencyService.aggregate(pipeline);

  const totalResult = await EmergencyService.aggregate([
    ...pipeline.filter(stage => !stage.$skip && !stage.$limit),
    { $count: "total" }
  ]);

  const total = totalResult[0]?.total || 0;

  return {
    meta: {
      page,
      limit,
      total,
      totalPage: Math.ceil(total / limit)
    },
    data: result
  };
};
export const sosService = {
    adminCreateSOS,
    getSOSList,
    adminUpdateSOS,
    createEmergencyService,
    guardJoinEmergencyService,
    guardFetchEmergencyService,
    clientFetchEmergencyService,
    adminFetchEmergencyService
}