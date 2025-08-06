import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "../../../services/apiBase";
import { toast } from "react-toastify";
import {
     removeBranchImageSuccess,
     updateBranchSuccess,
     uploadBranchImageSuccess,
     viewBranchImageFailure,
     viewBranchImageSuccess,
     viewBranchSuccess
} from "./branchSlice";
import { removeImageFailure } from "../profile/profileSlice";

export const branchApiSlice = createApi({
     reducerPath: 'branchApiSilce',
     baseQuery: baseQueryWithReauth,
     endpoints: (builder) => ({
          getBranch: builder.query({
               query: (data) => ({
                    url: "auth/branch/view",
                    method: "GET",
                    params: data
               }),
               async onQueryStarted(data, { dispatch, queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         if (response?.statusCode === 200) {
                              dispatch(viewBranchSuccess(response.data));
                         } else {
                              toast.error(response?.statusMessage || "Failed to Fetch Company Profile");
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
          updateBranch: builder.mutation({
               query: (data) => ({
                    url: "auth/branch/edit",
                    method: "POST",
                    body: data
               }),
               async onQueryStarted(data, { dispatch, queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         if (response?.statusCode === 200) {
                              dispatch(updateBranchSuccess(response.data));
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
          uploadBranchImage: builder.mutation({
               query: (data) => ({
                    url: "/auth/branch/upload-branch-image",
                    method: "POST",
                    body: data,
               }),
               async onQueryStarted(data, { dispatch, queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         if (response?.statusCode === 200) {
                              dispatch(uploadBranchImageSuccess(response.data))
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
          viewUploadedBranchImage: builder.mutation({
               query: (data) => ({
                    url: "/auth/branch/view-branch-image",
                    method: "POST",
                    body: data,
               }),
               async onQueryStarted(data, { dispatch, queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         if (response?.statusCode === 200) {
                              dispatch(viewBranchImageSuccess(response.data))
                         } else {
                              dispatch(viewBranchImageFailure(response))
                         }
                    } catch (error) {
                         console.log("error", error);
                    }
               }
          }),
          removeUploadedBranchImage: builder.mutation({
               query: (data) => ({
                    url: "/auth/branch/remove-branch-image",
                    method: "POST",
                    body: data,
               }),
               async onQueryStarted(data, { dispatch, queryFulfilled }) {
                    try {
                         const { data: response } = await queryFulfilled;
                         if (response?.statusCode === 200) {
                              dispatch(removeBranchImageSuccess(response.data))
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
          })
     })
})

export const {
     useGetBranchQuery,
     useUpdateBranchMutation,
     useUploadBranchImageMutation,
     useViewUploadedBranchImageMutation,
     useRemoveUploadedBranchImageMutation
} = branchApiSlice