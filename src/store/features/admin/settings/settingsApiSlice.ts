import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "../../../services/apiBase";
import {  getSettingsSuccess, updateSettingByIdSuccess } from "./settingsSlice";
import { toast } from "react-toastify";

export const settingsApiSlice = createApi({
     reducerPath: 'settingsApi',
     baseQuery: baseQueryWithReauth,
     endpoints: (builder) => ({
          // GET Settings
          getSettings: builder.query({
               query: (data) => ({
                    url: `/auth/company/view-settings`,
                    method: 'GET',
                    params: data
               }),
               async onQueryStarted(data, { dispatch, queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         if (response?.statusCode === 200) {
                              dispatch(getSettingsSuccess(response.data));
                         } else {
                              toast.error(response?.statusMessage || "Failed to fetch settings.");
                         }
                    } catch (error) {
                         console.error("Error:", error);
                         const errorMessages = error?.error?.data?.data?.message;
                         toast.error(errorMessages || "Something went wrong, please try again.");
                    }
               }
          }),

          // UPDATE Settings by ID
          updateSettingById: builder.mutation({
               query: (data) => ({
                    url: `/auth/company/update-setting?id=${data.id}`,
                    method: 'POST',
                    body: data
               }),
               async onQueryStarted(data, { dispatch, queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         if (response?.statusCode === 200) {
                              dispatch(updateSettingByIdSuccess(response.data))
                              toast.success(response?.statusMessage || "Setting updated successfully.");
                         } else {
                              toast.error(response?.statusMessage || "Failed to update setting.");
                         }
                    } catch (error) {
                         console.error("Update Error:", error);
                         const errorMessages = error?.error?.data?.data?.message;
                         toast.error(errorMessages || "Failed to update setting. Please try again.");
                    }
               }
          }),

          // Bulk Update Settings
          bulkUpdateSettings: builder.mutation({
               query: (data) => ({
                    url: `/auth/company/update-bulk-setting`,
                    method: 'POST',
                    body: data
               }),
               async onQueryStarted(data, { queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         console.log("response", response);
                         
                         if (response?.statusCode === 200) {
                              // dispatch(bulkUpdateSettingsSuccess(response.data))
                              toast.success(response?.statusMessage || "Settings updated successfully.");
                         } else {
                              toast.error(response?.statusMessage || "Failed to update settings.");
                         }
                    } catch (error) {
                         console.error("Bulk Update Error:", error);
                         const errorMessages = error?.error?.data?.data?.message;
                         toast.error(errorMessages || "Failed to update settings. Please try again.");
                    }
               }
          })
     })
});

export const {
     useGetSettingsQuery,
     useUpdateSettingByIdMutation,
     useBulkUpdateSettingsMutation
} = settingsApiSlice;
