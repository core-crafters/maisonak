import QueryBuilder from "../../../builder/QueryBuilder";
import AppError from "../../../error/AppError";
import { USER_ROLE } from "../../user/user.constants";
import { User } from "../../user/user.models";
import httpStatus from 'http-status';

const getUserApprovalList = async (query: any) => {
    const { role, hasGuardNdLicense } = query;

    if (!role) {
        throw new AppError(
            httpStatus.BAD_REQUEST,
            "Role query parameter is required"
        );
    }

    const baseFilter: Record<string, any> = {
        role,
        isVerifiedByAdmin: false,
        hasCompletedProfile: true,
    };

    // Guard specific filter
    if (role === USER_ROLE.GUARD) {
        if (hasGuardNdLicense !== undefined) {
            baseFilter.hasGuardNdLicense =
                hasGuardNdLicense === "true";
        }
    }

    const queryBuilder = new QueryBuilder(
        User.find(baseFilter),
        query
    )
        .search(["fullName", "email"])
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
const approveUser = async (userId: string) => {
    const user = await User.findById(userId);
    if (!user) {
        throw new AppError(httpStatus.NOT_FOUND, 'User not found');
    }
    user.isVerifiedByAdmin = true;
    await user.save();
    return user;
};
const rejectUser = async (userId: string, reason: string) => {
    const user = await User.findById(userId);
    if (!user) {
        throw new AppError(httpStatus.NOT_FOUND, 'User not found');
    }
    if (user.role === USER_ROLE.GUARD) {
        await User.findByIdAndUpdate(userId, { isDeleted: true });
        return null;
    }
    if (user.role === USER_ROLE.CLIENT) {
        if (user.isOrganizationProfileCreteRequestFromNew === true) {
            await User.findByIdAndUpdate(userId, { isDeleted: true });
            return null;
        }
    }
    user.isVerifiedByAdmin = true;
    user.isOrganizationProfile = false;
    await user.save();
    return user;
};


// old code 

// const getApprovedList = async (allQuery: any) => {
//     const { role, ...query } = allQuery;
//     if (!role) {
//         throw new AppError(
//             httpStatus.BAD_REQUEST,
//             "Role query parameter is required"
//         );
//     }
//     const baseFilter: Record<string, any> = {
//         role,
//         isVerifiedByAdmin: true,
//     };
//     const queryBuilder = new QueryBuilder(
//         User.find(baseFilter),
//         query
//     )
//         .search(["fullName", "email"])
//         .filter()
//         .sort()
//         .paginate()
//         .fields();
//     const [result, meta] = await Promise.all([
//         queryBuilder.modelQuery,
//         queryBuilder.countTotal(),
//     ]);
//     return {
//         meta,
//         data: result || [],
//     };
// };

// new code  
const getApprovedGuardList = async (allQuery: any) => {
    const {

        searchTerm,
        hasGuardNdLicense,
        page = 1,
        limit = 10,
    } = allQuery;



    const skip = (Number(page) - 1) * Number(limit);

    const matchStage: any = {
        role: USER_ROLE.GUARD,
        isVerifiedByAdmin: true,
    };

    // ✅ Boolean filter
    if (
        hasGuardNdLicense !== undefined &&
        hasGuardNdLicense !== ""
    ) {
        matchStage.hasGuardNdLicense =
            hasGuardNdLicense === "true";
    }

    // ✅ Search filter
    if (searchTerm && searchTerm.trim() !== "") {
        matchStage.$or = [
            { fullName: { $regex: searchTerm, $options: "i" } },
            { email: { $regex: searchTerm, $options: "i" } },
        ];
    }

 const aggregation = await User.aggregate([
    { $match: matchStage },

    // Lookup services for guards
    {
        $lookup: {
            from: "services",
            let: { guardId: "$_id" },
            pipeline: [
                { $match: { $expr: { $in: ["$$guardId", "$guardId"] } } },
            ],
            as: "services",
        },
    },

    // Lookup reports for each user
    {
        $lookup: {
            from: "reports",
            let: { userId: "$_id" },
            pipeline: [
                { $match: { $expr: { $eq: ["$reportedId", "$$userId"] } } },
            ],
            as: "userReports",
        },
    },

    // Add fields for completed, cancelled services and total reports
    {
        $addFields: {
            totalCompleteService: {
                $size: {
                    $filter: {
                        input: "$services",
                        as: "service",
                        cond: { $eq: ["$$service.status", "completed"] },
                    },
                },
            },
            totalCancelService: {
                $size: {
                    $filter: {
                        input: "$services",
                        as: "service",
                        cond: { $eq: ["$$service.status", "cancelled"] },
                    },
                },
            },
            totalReport: { $size: "$userReports" }, // count of reports against this user
        },
    },

    // Remove unnecessary arrays
    { $project: { services: 0, userReports: 0 ,password: 0} },

    { $skip: skip },
    { $limit: Number(limit) },
]);

    const total = await User.countDocuments(matchStage);

    return {
        success: true,
        statusCode: 200,
        message: "Approved List retrieved successfully",
        data: {
            meta: {
                page: Number(page),
                limit: Number(limit),
                total,
                totalPage: Math.ceil(total / Number(limit)),
            },
            data: aggregation,
        },
    };
};

const getApprovedClientList = async (allQuery: any) => {
    const { searchTerm, page = 1, limit = 10 } = allQuery;

    const skip = (Number(page) - 1) * Number(limit);

    const matchStage: any = {
        role: USER_ROLE.CLIENT,
        isVerifiedByAdmin: true,
    };

    // ✅ Search filter
    if (searchTerm && searchTerm.trim() !== "") {
        matchStage.$or = [
            { fullName: { $regex: searchTerm, $options: "i" } },
            { email: { $regex: searchTerm, $options: "i" } },
        ];
    }

    const aggregation = await User.aggregate([
        { $match: matchStage },

        // Lookup services where user is client
        {
            $lookup: {
                from: "services",
                let: { clientId: "$_id" },
                pipeline: [
                    { $match: { $expr: { $eq: ["$clientId", "$$clientId"] } } },
                ],
                as: "services",
            },
        },

        // Lookup reports for each client
        {
            $lookup: {
                from: "reports",
                let: { userId: "$_id" },
                pipeline: [
                    { $match: { $expr: { $eq: ["$reportedId", "$$userId"] } } },
                ],
                as: "userReports",
            },
        },

        // Add fields for service counts and total reports
        {
            $addFields: {
                totalCompleteService: {
                    $size: {
                        $filter: {
                            input: "$services",
                            as: "service",
                            cond: { $eq: ["$$service.status", "completed"] },
                        },
                    },
                },
                totalCancelService: {
                    $size: {
                        $filter: {
                            input: "$services",
                            as: "service",
                            cond: { $eq: ["$$service.status", "cancelled"] },
                        },
                    },
                },
                totalReport: { $size: "$userReports" },
            },
        },

        // Remove unnecessary arrays
        { $project: { services: 0, userReports: 0 } },

        { $skip: skip },
        { $limit: Number(limit) },
    ]);

    const total = await User.countDocuments(matchStage);

    return {
        success: true,
        statusCode: 200,
        message: "Approved Client List retrieved successfully",
        data: {
            meta: {
                page: Number(page),
                limit: Number(limit),
                total,
                totalPage: Math.ceil(total / Number(limit)),
            },
            data: aggregation,
        },
    };
};
export const userApprovalService = {
    getUserApprovalList,
    approveUser,
    rejectUser,
    getApprovedGuardList,
    getApprovedClientList,

};