import { USER_ROLE } from "../user/user.constants";
import { User } from "../user/user.models";
import { GuardSearchQuery } from "./client.interface";
import { parseExperienceRange } from "./client.utils";
import { Block } from "../Block/block.model";

// const guardListForHire = async (query: GuardSearchQuery) => {
//     // Ensure number type for pagination
//     let page = query.page ? Number(query.page) : 1;
//     let limit = query.limit ? Number(query.limit) : 10;
//     console.log(query.isUserActive, 'query.isUserActive');
//     if (isNaN(page) || page < 1) page = 1;
//     if (isNaN(limit) || limit < 1) limit = 10;

//     const skip = (page - 1) * limit;
//     const pipeline: any[] = [];
//     let isUserActive: boolean;

//     if (query.isUserActive === undefined) {
//         isUserActive = true;
//     } else {
//         isUserActive = query.isUserActive === 'true';
//     }
//     /* ---------------- Base Match ---------------- */
//     pipeline.push({
//         $match: {
//             role: USER_ROLE.GUARD,
//             isUserActive,
//             hasHourlyRate: true,
//         },
//     });

//     /* ---------------- Search ---------------- */
//     if (query.search) {
//         pipeline.push({
//             $match: {
//                 $or: [
//                     { fullName: { $regex: query.search, $options: 'i' } },
//                     { email: { $regex: query.search, $options: 'i' } },
//                 ],
//             },
//         });
//     }

//     /* ---------------- Guard Category ---------------- */
//     if (query.guardCategory) {
//         pipeline.push({
//             $match: { guardServices: query.guardCategory },
//         });
//     }

//     /* ---------------- Experience ---------------- */
//     const exp = parseExperienceRange(query.experienceRange);
//     if (exp) {
//         pipeline.push({
//             $match: {
//                 yearsOfExperience: { $gte: exp.min, $lte: exp.max },
//             },
//         });
//     }

//     /* ---------------- Gender ---------------- */
//     if (query.gender) {
//         pipeline.push({
//             $match: { gender: query.gender },
//         });
//     }

//     /* ---------------- Hourly Rate ---------------- */
//     if (query.guardCategory || query.minPrice !== undefined || query.maxPrice !== undefined) {
//         pipeline.push({
//             $addFields: {
//                 matchedRate: {
//                     $filter: {
//                         input: '$hourlyRates',
//                         as: 'rate',
//                         cond: {
//                             $and: [
//                                 query.guardCategory
//                                     ? { $eq: ['$$rate.guardType', query.guardCategory] }
//                                     : true,
//                                 query.minPrice !== undefined
//                                     ? { $gte: ['$$rate.rate', query.minPrice] }
//                                     : true,
//                                 query.maxPrice !== undefined
//                                     ? { $lte: ['$$rate.rate', query.maxPrice] }
//                                     : true,
//                             ],
//                         },
//                     },
//                 },
//             },
//         });

//         pipeline.push({
//             $match: { matchedRate: { $ne: [] } },
//         });
//     }

//     /* ---------------- Rating ---------------- */
//     if (query.rating) {
//         pipeline.push({
//             $match: { averageRating: { $gte: query.rating } },
//         });
//     }

//     /* ---------------- Price Sort ---------------- */
//     if (query.priceSort) {
//         pipeline.push({
//             $addFields: {
//                 sortPrice: { $min: '$matchedRate.rate' },
//             },
//         });

//         pipeline.push({
//             $sort: { sortPrice: query.priceSort === 'low' ? 1 : -1 },
//         });
//     } else {
//         pipeline.push({ $sort: { createdAt: -1 } });
//     }

//     /* ---------------- Pagination + Meta ---------------- */
//     pipeline.push({
//         $facet: {
//             meta: [
//                 { $count: 'total' },
//                 {
//                     $addFields: {
//                         page,
//                         limit,
//                         totalPages: { $ceil: { $divide: ['$total', limit] } },
//                     },
//                 },
//             ],
//             data: [
//                 { $skip: skip },
//                 { $limit: limit },
//                 {
//                     $project: {
//                         password: 0,
//                         matchedRate: 0,
//                         sortPrice: 0,
//                     },
//                 },
//             ],
//         },
//     });

//     const result = await User.aggregate(pipeline);

//     // Ensure meta and data exist
//     const meta = result[0]?.meta[0] || { total: 0, page, limit, totalPages: 0 };
//     const data = result[0]?.data || [];

//     return { meta, data };
// };

const guardListForHire = async (query: GuardSearchQuery, clientId?: string) => {
    // ---------------- Pagination ----------------
    let page = query.page ? Number(query.page) : 1;
    let limit = query.limit ? Number(query.limit) : 10;
    if (isNaN(page) || page < 1) page = 1;
    if (isNaN(limit) || limit < 1) limit = 10;
    const skip = (page - 1) * limit;

    // ---------------- Type conversions ----------------
    const isUserActive =
        query.isUserActive === undefined ? true : query.isUserActive === 'true';

    const minPrice = query.minPrice !== undefined ? Number(query.minPrice) : undefined;
    const maxPrice = query.maxPrice !== undefined ? Number(query.maxPrice) : undefined;

    const pipeline: any[] = [];
    const blockedGuardIds = clientId
        ? (await Block.find({
            $or: [{ blockerId: clientId }, { blockedId: clientId }],
        }).select('blockerId blockedId').lean()).map((row) =>
            row.blockerId.toString() === clientId ? row.blockedId : row.blockerId,
        )
        : [];

    // ---------------- Base Match ----------------
    pipeline.push({
        $match: {
            _id: { $nin: blockedGuardIds },
            role: USER_ROLE.GUARD,
            isUserActive,
            hasHourlyRate: true,
        },
    });

    // ---------------- Search ----------------
    if (query.search) {
        pipeline.push({
            $match: {
                $or: [
                    { fullName: { $regex: query.search, $options: 'i' } },
                    { email: { $regex: query.search, $options: 'i' } },
                ],
            },
        });
    }

    // ---------------- Guard Category ----------------
    if (query.guardCategory) {
        pipeline.push({
            $match: { guardServices: query.guardCategory },
        });
    }

    // ---------------- Experience ----------------
    const exp = parseExperienceRange(query.experienceRange);
    if (exp) {
        pipeline.push({
            $match: {
                yearsOfExperience: { $gte: exp.min, $lte: exp.max },
            },
        });
    }

    // ---------------- Gender ----------------
    if (query.gender) {
        pipeline.push({
            $match: { gender: query.gender },
        });
    }

    // ---------------- Hourly Rate ----------------
    if (query.guardCategory || minPrice !== undefined || maxPrice !== undefined) {
        pipeline.push({
            $addFields: {
                matchedRate: {
                    $filter: {
                        input: '$hourlyRates',
                        as: 'rate',
                        cond: {
                            $and: [
                                query.guardCategory
                                    ? { $eq: ['$$rate.guardType', query.guardCategory] }
                                    : true,
                                minPrice !== undefined
                                    ? { $gte: ['$$rate.rate', minPrice] }
                                    : true,
                                maxPrice !== undefined
                                    ? { $lte: ['$$rate.rate', maxPrice] }
                                    : true,
                            ],
                        },
                    },
                },
            },
        });

        pipeline.push({
            $match: { matchedRate: { $ne: [] } },
        });
    }

    // ---------------- Rating ----------------
    if (query.rating) {
        pipeline.push({
            $match: { averageRating: { $gte: Number(query.rating) } },
        });
    }

    // ---------------- Price Sort ----------------
    if (query.priceSort) {
        pipeline.push({
            $addFields: {
                sortPrice: { $min: '$matchedRate.rate' },
            },
        });

        pipeline.push({
            $sort: { sortPrice: query.priceSort === 'low' ? 1 : -1 },
        });
    } else {
        pipeline.push({ $sort: { createdAt: -1 } });
    }

    // ---------------- Pagination + Meta ----------------
    pipeline.push({
        $facet: {
            meta: [
                { $count: 'total' },
                {
                    $addFields: {
                        page,
                        limit,
                        totalPages: { $ceil: { $divide: ['$total', limit] } },
                    },
                },
            ],
            data: [
                { $skip: skip },
                { $limit: limit },
                {
                    $project: {
                        password: 0,
                        matchedRate: 0,
                        sortPrice: 0,
                    },
                },
            ],
        },
    });

    const result = await User.aggregate(pipeline);

    const meta = result[0]?.meta[0] || { total: 0, page, limit, totalPages: 0 };
    const data = result[0]?.data || [];

    return { meta, data };
};

const getTopRatedGuards = async (minRating: number, page: number, limit: number, clientId?: string) => {
    if (isNaN(page) || page < 1) page = 1;
    if (isNaN(limit) || limit < 1) limit = 10;

    const skip = (page - 1) * limit;

    const blockedGuardIds = clientId
        ? (await Block.find({
            $or: [{ blockerId: clientId }, { blockedId: clientId }],
        }).select('blockerId blockedId').lean()).map((row) =>
            row.blockerId.toString() === clientId ? row.blockedId : row.blockerId,
        )
        : [];

    const pipeline: any[] = [
        {
            $match: {
                _id: { $nin: blockedGuardIds },
                role: USER_ROLE.GUARD,
                isUserActive: true,
                averageRating: { $gte: minRating },
            },
        },
        {
            $sort: { averageRating: -1, createdAt: -1 }, // highest rating first
        },
        {
            $facet: {
                meta: [
                    { $count: 'total' },
                    {
                        $addFields: {
                            page,
                            limit,
                            totalPages: { $ceil: { $divide: ['$total', limit] } },
                        },
                    },
                ],
                data: [
                    { $skip: skip },
                    { $limit: limit },
                    {
                        $project: {
                            password: 0,
                        },
                    },
                ],
            },
        },
    ];

    const result = await User.aggregate(pipeline);

    const meta = result[0]?.meta[0] || { total: 0, page, limit, totalPages: 0 };
    const data = result[0]?.data || [];

    return { meta, data };
};


export const clientService = {
    guardListForHire,
    getTopRatedGuards

}