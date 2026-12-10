import { USER_ROLE } from "../user/user.constants";
import { User } from "../user/user.models";
import { Block } from "../Block/block.model";

export const getNearbyUsers = async (lat: number, lng: number, radiusInKm = 10, requesterId?: string) => {
  const radiusInRadians = radiusInKm / 6378.1; // Earth radius in km
  const excludedUserIds = requesterId
    ? (await Block.find({
        $or: [{ blockerId: requesterId }, { blockedId: requesterId }],
      }).select('blockerId blockedId').lean()).map((row) =>
        row.blockerId.toString() === requesterId ? row.blockedId : row.blockerId,
      )
    : [];
  return await User.find({
    _id: { $nin: excludedUserIds },
    'address.location': {
      $geoWithin: { $centerSphere: [[lng, lat], radiusInRadians] }
    },
    role: USER_ROLE.GUARD,
    isVerifiedByAdmin: true,
    
  }).select('address').lean();
};