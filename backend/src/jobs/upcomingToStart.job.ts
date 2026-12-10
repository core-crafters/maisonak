import cron from "node-cron";
import Service from "../app/modules/Service/service.model";
import { SERVICE_STATUS } from "../app/modules/Service/service.constant";



// Runs every 10 minutes
cron.schedule("*/10 * * * *", async () => {
    try {
        const now = new Date();

       const result = await Service.updateMany(
            {
                status: SERVICE_STATUS.PAYMENT,
                startTime: { $lte: now },
            },
            {
                $set: { status: SERVICE_STATUS.START },
            }
        );
        console.log(`Service start cron: Updated ${result.modifiedCount} services to 'start' status.`);
    } catch (error) {
        console.error("Service start cron error:", error);
    }
});
