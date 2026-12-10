
import { GuardService } from "./guardService.model";


const upsertGuardDutyService = async (serviceId: string, guardId: string, todayDate: string) => {
    const today = new Date(todayDate);
    today.setHours(0, 0, 0, 0);
    let guardDuty = await GuardService.findOne({ serviceId, guardId, date: today });
    if (!guardDuty) {
        // Create new record with current time as startDutyTime
        guardDuty = await GuardService.create({
            serviceId,
            guardId,
            date: today,
            startDutyTime: new Date(),
        });
    } else {
        guardDuty.endDutyTime = new Date();
        await guardDuty.save();
    }

    return guardDuty;

};


const getShiftDetails = async (guardId: string, serviceId: string) => {
    const guardDuty = await GuardService.find({ serviceId, guardId });
    return guardDuty;
}


const totalHourCount = async (guardId: string) => {
  const guardDuty = await GuardService.find({ guardId }).populate('serviceId', 'perDayTotalHours');

  const totalHours = guardDuty.reduce((sum, duty) => {
    const hours = (duty.serviceId as any)?.perDayTotalHours ?? 0;
    return sum + hours;
  }, 0);

  return totalHours;
};
export const guardServiceService = {
    upsertGuardDutyService,
    getShiftDetails,
    totalHourCount
}