import { User } from '../../user/user.models';
import { USER_ROLE } from '../../user/user.constants';
import { getTotalAdminEarning } from '../../Finance/Payment/payment.util';

const getDashboardOverview = async (year: number) => {
    // =========================
    // 1️⃣ Total Counts
    // =========================

    const totalGuard = await User.countDocuments({
        role: USER_ROLE.GUARD,
        isVerifiedByAdmin: true,
    });

    const totalClient = await User.countDocuments({
        role: USER_ROLE.CLIENT,
        isVerifiedByAdmin: true,
    });

    const totalUser = totalGuard + totalClient;

    // =========================
    // 2️⃣ Month-wise Overview
    // =========================

    const startDate = new Date(`${year}-01-01`);
    const endDate = new Date(`${year + 1}-01-01`);

    const aggregation = await User.aggregate([
        {
            $match: {
                createdAt: { $gte: startDate, $lt: endDate },
                role: { $in: [USER_ROLE.GUARD, USER_ROLE.CLIENT] },
            },
        },
        {
            $group: {
                _id: {
                    month: { $month: '$createdAt' },
                    role: '$role',
                },
                count: { $sum: 1 },
            },
        },
    ]);

    // =========================
    // 3️⃣ Initialize All Months
    // =========================

    const monthKeys = [
        'jan', 'feb', 'mar', 'apr',
        'may', 'jun', 'jul', 'aug',
        'sep', 'oct', 'nov', 'dec',
    ];

    const userOverview: Record<
        string,
        { client: number; guard: number }
    > = {};

    monthKeys.forEach((month) => {
        userOverview[month] = {
            client: 0,
            guard: 0,
        };
    });

    // =========================
    // 4️⃣ Map Aggregation Result
    // =========================

    aggregation.forEach((item) => {
        const monthIndex = item._id.month - 1; // month starts from 1
        const role = item._id.role;
        const count = item.count;

        const monthKey = monthKeys[monthIndex];

        if (role === USER_ROLE.CLIENT) {
            userOverview[monthKey].client = count;
        }

        if (role === USER_ROLE.GUARD) {
            userOverview[monthKey].guard = count;
        }
    });
const totalEarning = await getTotalAdminEarning();
    return {
        totalGuard,
        totalClient,
        totalUser,
        userOverview,
        totalEarning
    };
};

export const dashboardOverviewService = {
    getDashboardOverview,
};