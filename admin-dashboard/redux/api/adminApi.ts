import { tagTypes } from "../tagTypes";
import { baseApi } from "./baseApi";

interface Filter {
  page?: number;
  limit?: number;
  search?: string;
}
interface Response {
  data: any | void;
}
export const adminApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getFaqs: build.query<Response, any>({
      query: (params) => ({
        url: `/fandq/all`,
        method: "GET",
        params,
      }),
      // providesTags: [tagTypes.faq],
    }),
    addFaqs: build.mutation<Response, any>({
      query: (body) => ({
        url: `/fandq`,
        method: "POST",
        body,
      }),
      // invalidatesTags: [tagTypes.faq],
    }),
    updateFaq: build.mutation<Response, any>({
      query: ({ id, data }) => ({
        url: `/fandq/${id}`,
        method: "PUT",
        body: data,
      }),
      // invalidatesTags: [tagTypes.faq],
    }),

    deleteFaq: build.mutation<Response, any>({
      query: (id) => ({
        url: `/fandq/${id}`,
        method: "DELETE",
      }),
      // invalidatesTags: [tagTypes.faq],
    }),
    //Guard Approvals
    guardRequestList: build.query<Response, any>({
      query: (params) => ({
        url: `/dashboard/user-approval/approval-list`,
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.guardRequest],
    }),

    guardApprovalList: build.query<Response, any>({
      query: (params) => ({
        url: `/dashboard/user-approval/approved-guard-list`,
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.guardRequest],
    }),
    guardblock: build.mutation<Response, any>({
      query: ({ id }) => ({
        url: `/admin/block/${id}`,
        method: "PATCH",
      }),
      invalidatesTags: [tagTypes.guardRequest],
    }),

    guardAccept: build.mutation<Response, any>({
      query: ({ id }) => ({
        url: `/dashboard/user-approval/approve-user/${id}`,
        method: "PATCH",
      }),
      invalidatesTags: [tagTypes.guardRequest],
    }),
    guardReject: build.mutation<Response, any>({
      query: ({ id }) => ({
        url: `/dashboard/user-approval/reject-user/${id}`,
        method: "PATCH",
      }),
      invalidatesTags: [tagTypes.guardRequest],
    }),
    //Client Approvals////////////////////////
    clientRequestList: build.query<Response, any>({
      query: (params) => ({
        url: `/dashboard/user-approval/approval-list`,
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.clientRequest],
    }),
    clientApprovalList: build.query<Response, any>({
      query: (params) => ({
        url: `/dashboard/user-approval/approved-client-list`,
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.clientRequest],
    }),

    clientblock: build.mutation<Response, any>({
      query: ({ id }) => ({
        url: `/admin/block/${id}`,
        method: "PATCH",
      }),
      invalidatesTags: [tagTypes.clientRequest],
    }),
    clientAccept: build.mutation<Response, any>({
      query: ({ id }) => ({
        url: `/dashboard/user-approval/approve-user/${id}`,
        method: "PATCH",
      }),
      invalidatesTags: [tagTypes.clientRequest],
    }),
    clientReject: build.mutation<Response, any>({
      query: ({ id }) => ({
        url: `/dashboard/user-approval/reject-user/${id}`,
        method: "PATCH",
      }),
      invalidatesTags: [tagTypes.clientRequest],
    }),
    ///Sos/////////////////
    sosList: build.query<Response, any>({
      query: (params) => ({
        url: `/sos/admin-fetch-emergency-service`,
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.sos],
    }),
    sosCategoryList: build.query<Response, any>({
      query: (params) => ({
        url: `/sos/get-sos-list`,
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.sos],
    }),

    sosUpdate: build.mutation<Response, any>({
      query: ({ id }) => ({
        url: `/sos/update-sos-service/${id}`,
        method: "PATCH",
      }),
      invalidatesTags: [tagTypes.sos],
    }),

    /////////Job Management//////////
    jobList: build.query<Response, any>({
      query: (params) => ({
        url: `/services/all-service`,
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.job],
    }),

    //////////// Earning////////////
    earningList: build.query<Response, any>({
      query: (params) => ({
        url: `/payment/admin-service-earning-history`,
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.earning],
    }),
    ///Commision Setup
    commissionPercentage: build.query<Response, any>({
      query: (params) => ({
        url: `/admin/admin-commission`,
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.commission],
    }),
    commissionUpdate: build.mutation<Response, any>({
      query: (body) => ({
        url: `/admin/update-admin-commission`,
        method: "PATCH",
        body,
      }),
      invalidatesTags: [tagTypes.commission],
    }),
    ///Ratting
    rattingList: build.query<Response, any>({
      query: (params) => ({
        url: `/rating/admin/all-rating`,
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.ratting],
    }),
    reportList: build.query<Response, any>({
      query: (params) => ({
        url: `/reports`,
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.report],
    }),
    reportUpdate: build.mutation<Response, any>({
      query: (id) => ({
        url: `/reports/update/${id}`,
        method: "PATCH",
      }),
      invalidatesTags: [tagTypes.report],
    }),

    // end
  }),
});

export const {
  useGetFaqsQuery,
  useAddFaqsMutation,
  useUpdateFaqMutation,
  useDeleteFaqMutation,
  //Guard Approvals
  useGuardRequestListQuery,
  useGuardAcceptMutation,
  useGuardRejectMutation,
  useGuardApprovalListQuery,
  useGuardblockMutation,
  //client Approvals
  useClientRequestListQuery,
  useClientAcceptMutation,
  useClientRejectMutation,
  useClientApprovalListQuery,
  useClientblockMutation,
  //Sos
  useSosListQuery,
  useSosCategoryListQuery,
  useSosUpdateMutation,
  //Job Management
  useJobListQuery,
  //Earning
  useEarningListQuery,
  //Commission
  useCommissionPercentageQuery,
  useCommissionUpdateMutation,
  //Ratting
  useRattingListQuery,
  //Report
  useReportListQuery,
  useReportUpdateMutation,
} = adminApi;
