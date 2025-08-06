import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "../../../services/apiBase";
import { toast } from "react-toastify";
import {
     removeCompanyImageSuccess,
     updateCompanyProfileSuccess,
     uploadCompanyImageSuccess,
     viewCompanyImageFailure,
     viewCompanyImageSuccess,
     viewCompanyProfileSuccess
} from "./comapnyProfileSlice";
import { removeImageFailure } from "../profile/profileSlice";

export const companyProfileApiSlice = createApi({
     reducerPath: 'companyProfileApiSilce',
     baseQuery: baseQueryWithReauth,
     endpoints: (builder) => ({
          getCompanyProfile: builder.query({
               query: (data) => ({
                    url: "auth/company/view",
                    method: "GET",
                    params: data
               }),
               async onQueryStarted(data, { dispatch, queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         if (response?.statusCode === 200) {
                              dispatch(viewCompanyProfileSuccess(response.data));
                         } else {
                              toast.error(response?.statusMessage || "Failed to Fetch Company Profile");
                         }
                    } catch (error) {
                         console.log("error", error?.error);
                         const errorMessages = error?.error?.data?.data?.message;
                         if (errorMessages) {
                              toast.error(errorMessages);
                         } else {
                              toast.error("Something went wrong, please try again.");
                         }
                    }
               }
          }),
          updateCompanyProfile: builder.mutation({
               query: (data) => ({
                    url: "auth/company/edit",
                    method: "POST",
                    body: data
               }),
               async onQueryStarted(data, { dispatch, queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         if (response?.statusCode === 200) {
                              dispatch(updateCompanyProfileSuccess(response.data));
                              toast.success(response?.statusMessage || "Company Profile Updated Successfully");
                         } else {
                              toast.error(response?.statusMessage || "Failed to Fetch Company Profile");
                         }
                    } catch (error) {
                         console.log("error", error);
                         const errorMessages = error?.data?.data?.map((err) => err.message).join(", ");

                         if (errorMessages) {
                              toast.error(errorMessages);
                         } else {
                              toast.error("Something went wrong, please try again.");
                         }
                    }
               }
          }),
          uploadCompanyImage: builder.mutation({
               query: (data) => ({
                    url: "/auth/company/upload-company-image",
                    method: "POST",
                    body: data,
               }),
               async onQueryStarted(data, { dispatch, queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         if (response?.statusCode === 200) {
                              dispatch(uploadCompanyImageSuccess(response.data))
                              toast.success(response?.statusMessage || "Image Uploaded Successfully")
                         } else {
                              toast.error(response?.statusMessage || "Failed to Upload Image");
                         }
                    } catch (error) {
                         console.log("error", error);
                         const errorMessages = error?.error?.data?.data?.message;
                         if (errorMessages) {
                              toast.error(errorMessages);
                         } else {
                              toast.error("Something went wrong, please try again.");
                         }
                    }
               }
          }),
          viewUploadedCompanyImage: builder.mutation({
               query: (data) => ({
                    url: "/auth/company/view-company-image",
                    method: "POST",
                    body: data,
               }),
               async onQueryStarted(data, { dispatch, queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         if (response?.statusCode === 200) {
                              dispatch(viewCompanyImageSuccess(response.data))
                         } else {
                              dispatch(viewCompanyImageFailure(response))
                         }
                    } catch (error) {
                         console.log("error", error);
                    }
               }
          }),
          removeUploadedCompanyImage: builder.mutation({
               query: (data) => ({
                    url: "/auth/company/remove-company-image",
                    method: "POST",
                    body: data,
               }),
               async onQueryStarted(data, { dispatch, queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         if (response?.statusCode === 200) {
                              dispatch(removeCompanyImageSuccess(response.data))
                              toast.success(response?.statusMessage || "Image Removed Successfully")
                         } else {
                              dispatch(removeImageFailure(response))
                         }
                    } catch (error) {
                         console.log("error", error);
                         const errorMessages = error?.error?.data?.data?.message;
                         if (errorMessages) {
                              toast.error(errorMessages);
                         } else {
                              toast.error("Something went wrong, please try again.");
                         }
                    }
               }
          }),
          getCompanyLicence: builder.query({
               query: (data) => ({
                    url: "/auth/company/licence",
                    method: "GET",
                    params: data,
               }),
               async onQueryStarted(data, { dispatch, queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         if (response?.statusCode === 200) {
                              console.log("response", response)
                         } else {
                              console.log(response?.statusMessage || "Failed to Fetch Company Licence");
                         }
                    } catch (error) {
                         console.log("error", error);
                         const errorMessages = error?.error?.data?.data?.message;
                         if (errorMessages) {
                              toast.error(errorMessages);
                         } else {
                              toast.error("Something went wrong, please try again.");
                         }
                    }
               }

          })
     })
})

export const {
     useGetCompanyProfileQuery,
     useUpdateCompanyProfileMutation,
     useUploadCompanyImageMutation,
     useViewUploadedCompanyImageMutation,
     useRemoveUploadedCompanyImageMutation,
     useGetCompanyLicenceQuery
} = companyProfileApiSlice