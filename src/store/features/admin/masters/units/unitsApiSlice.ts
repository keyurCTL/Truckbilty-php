import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "../../../../services/apiBase";
import { toast } from "react-toastify";
import { getUnitsListSuccess } from "./unitsSlice";

export const unitsApiSlice = createApi({
     reducerPath: 'unitsApi',
     baseQuery: baseQueryWithReauth,
     tagTypes: ['units'],
     endpoints: (builder) => ({
          // GET Units List
          getUnitsList: builder.query({
               query: (data) => ({
                    url: `/finance/units/list?page=${data.page}&pageSize=${data.perPage}`,
                    method: 'GET',
               }),
               providesTags: ['units'],
               async onQueryStarted(data, { dispatch, queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         if (response?.statusCode === 200) {
                              dispatch(getUnitsListSuccess(response.data));
                         } else {
                              toast.error(response?.statusMessage || "Failed to fetch units.");
                         }
                    } catch (error) {
                         console.error("Fetch Error:", error);
                         toast.error(error?.error?.data?.message || "Failed to fetch units.");
                    }
               }
          }),

          // POST Create Unit
          createUnit: builder.mutation({
               query: (data) => ({
                    url: `/finance/units/create`,
                    method: 'POST',
                    body: data,
               }),
               invalidatesTags: ['units'],
               async onQueryStarted(data, { queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         
                              if (response?.statusCode === 200) {
                                   toast.success(response?.statusMessage || "Unit created successfully.")
                              } else {
                                   toast.error(response?.statusMessage || "Failed to create unit.");
                              }
                    } catch (error) {
                         console.error("Create Error:", error);
                         toast.error(error?.error?.data?.message || "Failed to create unit.");
                    }
               }
          }),

          // POST Edit Unit
          editUnit: builder.mutation({
               query: ({ id, ...data }) => ({
                    url: `/finance/units/edit?id=${id}`,
                    method: 'POST',
                    body: data,
               }),
               invalidatesTags: ['units'],
               async onQueryStarted(data, { queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         response?.statusCode === 200
                              ? toast.success(response?.statusMessage || "Unit updated successfully.")
                              : toast.error(response?.statusMessage || "Failed to update unit.");
                    } catch (error) {
                         console.error("Edit Error:", error);
                         toast.error(error?.error?.data?.message || "Failed to update unit.");
                    }
               }
          }),

          // GET View Unit
          viewUnit: builder.query({
               query: (id) => ({
                    url: `/finance/units/view?id=${id}`,
                    method: 'GET',
               }),
               providesTags: ['units'],
               async onQueryStarted(id, { queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         response?.statusCode === 200
                              ? console.log(response?.statusMessage || "Unit details fetched successfully.")
                              : toast.error(response?.statusMessage || "Failed to fetch unit details.");
                    } catch (error) {
                         console.error("View Error:", error);
                         toast.error(error?.error?.data?.message || "Failed to fetch unit details.");
                    }
               }
          }),

          // DELETE Remove Unit
          removeUnit: builder.mutation({
               query: (id) => ({
                    url: `/finance/units/remove?id=${id}`,
                    method: 'DELETE',
               }),
               invalidatesTags: ['units'],
               async onQueryStarted(id, { queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         response?.statusCode === 200
                              ? toast.success(response?.statusMessage || "Unit removed successfully.")
                              : toast.error(response?.statusMessage || "Failed to remove unit.");
                    } catch (error) {
                         console.error("Remove Error:", error);
                         toast.error(error?.error?.data?.message || "Failed to remove unit.");
                    }
               }
          }),
     }),
});

export const {
     useGetUnitsListQuery,
     useCreateUnitMutation,
     useEditUnitMutation,
     useViewUnitQuery,
     useRemoveUnitMutation,
} = unitsApiSlice;
