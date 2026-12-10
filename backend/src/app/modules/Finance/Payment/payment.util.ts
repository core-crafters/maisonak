import Service from "../../Service/service.model";

export const getTotalAdminEarning = async () => {
  const pipeline: any[] = [
    {
      $match: {
        status: { $in: ["complete", "cancel"] } // only complete/cancel
      }
    },
    {
      $addFields: {
        commission: { $subtract: ["$netFare", "$fare"] }
      }
    },
    {
      $addFields: {
        adminEarning: {
          $cond: [
            { $eq: ["$status", "complete"] },
            "$commission",
            {
              $cond: [
                { $ifNull: ["$refundPercentage", false] }, // if refundPercentage exists
                { $multiply: ["$commission", { $divide: [{ $subtract: [100, "$refundPercentage"] }, 100] }] },
                "$commission" // if refundPercentage is missing, admin gets full commission
              ]
            }
          ]
        }
      }
    },
    {
      $group: {
        _id: null,
        totalAdminEarning: { $sum: "$adminEarning" }
      }
    }
  ];

  const result = await Service.aggregate(pipeline);
  return result[0]?.totalAdminEarning || 0;
};