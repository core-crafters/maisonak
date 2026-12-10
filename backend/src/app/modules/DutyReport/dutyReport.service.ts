import { Types } from "mongoose";
import Service from "../Service/service.model";
import { TDutyReport } from "./dutyReport.interface"
import AppError from "../../error/AppError";
import httpStatus from "http-status";
import { DutyReport } from "./dutyReport.model";
import { IJwtPayload } from "../auth/auth.interface";
import QueryBuilder from "../../builder/QueryBuilder";

const createDutyReport = async (userId: string, serviceId: string, payload: Pick<TDutyReport, 'images' | 'comment'>) => {
    // Make sure IDs are ObjectId
    const guardObjectId = new Types.ObjectId(userId);

    // Check if this guard already exists in this service
    const existingService = await Service.findOne({
        _id: serviceId,
        guardId: guardObjectId,
    });

    if (!existingService) {
        throw new AppError(httpStatus.NOT_FOUND, 'Service not found');
    }
    const dutyReportDat = {
        userId,
        serviceId,
        ...payload
    }

    const dutyReport = await DutyReport.create(dutyReportDat);
    return dutyReport

}

const getDutyReportByServiceId = async (user: IJwtPayload, serviceId: string, query: Record<string, any>) => {
    const dutyFilter: any = { serviceId };
    if (user.role === 'guard') {
        dutyFilter.userId = user.userId;
    }
    console.log('Duty Report Filter:', dutyFilter);
    const dutyQuery = new QueryBuilder(DutyReport.find(dutyFilter).populate('userId', 'fullName profileImage'), query).paginate().sort().fields();
    const [result, meta] = await Promise.all([
        dutyQuery.modelQuery,
        dutyQuery.countTotal(),
    ]);
    return {
        meta,
        data: result || [],
    };

}


export const dutyReportService = { createDutyReport, getDutyReportByServiceId }