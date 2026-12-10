// src/redux/api/chatApi.ts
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

export const chatApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getChatList: build.query<Response, any>({
      query: (params) => ({
        url: `/chat/get-chat-list`,
        method: "GET",
        params,
      }),
      providesTags: [tagTypes.chatList],
    }),

    createChat: build.mutation({
      query: (body) => ({
        url: `/chat/create-single-chat`,
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.chatList],
    }),

    getChat: build.query<Response, any>({
      query: (data) => ({
        url: `/chat/${data.chatId}/messages`,
        method: "GET",
        params: data.params,
      }),
      providesTags: [tagTypes.chat],
    }),
    documentUpload: build.mutation({
      query: (body) => ({
        url: `/chat/upload-chat-document`,
        method: "POST",
        body,
      }),
      invalidatesTags: [tagTypes.chat],
    }),

    //End
  }),
});

export const {
  useGetChatListQuery,
  useGetChatQuery,
  useLazyGetChatQuery,
  useDocumentUploadMutation,
  useCreateChatMutation
} = chatApi;
