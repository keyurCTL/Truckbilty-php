import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauth } from "../../../services/apiBase";
import { getProfileSuccess, removeImageFailure, removeImageSuccess, updateProfileSuccess, uploadImageSuccess, viewImageFailure, viewImageSuccess } from "./profileSlice";
import { toast } from "react-toastify";

export const profileApiSlice = createApi({
    reducerPath: "profileApiSlice",
    baseQuery: baseQueryWithReauth,
    endpoints: (builder) => ({
        getProfile: builder.query({
            query: (data) => ({
                url: "/auth/user/profile",
                method: "GET",
                params: data,
            }),
            async onQueryStarted(data, { dispatch, queryFulfilled }) {
                try {
                    const { data: response } = await queryFulfilled;
                    if (response?.statusCode === 200) {
                        dispatch(getProfileSuccess(response.data));
                        //     toast.success(response?.statusMessage || "Profile Fetched Successfully");
                    } else {
                        toast.error(response?.statusMessage || "Failed to Fetch Profile");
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
        updateUserProfile: builder.mutation({
            query: (data) => ({
                url: "/auth/user/edit",
                method: "POST",
                body: data,
            }),
            async onQueryStarted(data, { dispatch, queryFulfilled }) {
                try {
                    const { data: response } = await queryFulfilled;
                    if (response?.statusCode === 200) {
                        toast.success(response?.statusMessage || "Profile Updated Successfully");
                        dispatch(updateProfileSuccess(response.data))
                    } else {
                        toast.error(response?.statusMessage || "Failed to Update Profile");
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
        uploadImage: builder.mutation({
            query: (data) => ({
                url: "/auth/user/upload-image",
                method: "POST",
                body: data,
            }),
            async onQueryStarted(data, { dispatch, queryFulfilled }) {
                try {
                    const { data: response } = await queryFulfilled;
                    if (response?.statusCode === 200) {
                        dispatch(uploadImageSuccess(response.data))
                        toast.success(response?.statusMessage || "Image Uploaded Successfully")
                    } else {
                        toast.error(response?.statusMessage || "Failed to Upload Image");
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
        viewUploadedImage: builder.mutation({
            query: (data) => ({
                url: "/auth/user/view-image",
                method: "POST",
                body: data,
            }),
            async onQueryStarted(data, { dispatch, queryFulfilled }) {
                try {
                    const { data: response } = await queryFulfilled;
                    if (response?.statusCode === 200) {
                        dispatch(viewImageSuccess(response.data))
                    } else {
                        dispatch(viewImageFailure(response))
                    }
                } catch (error) {
                    console.log("error", error);
                }
            }
        }),
        removeUploadedImage: builder.mutation({
            query: (data) => ({
                url: "/auth/user/remove-image",
                method: "POST",
                body: data,
            }),
            async onQueryStarted(data, { dispatch, queryFulfilled }) {
                try {
                    const { data: response } = await queryFulfilled;
                    if (response?.statusCode === 200) {
                        dispatch(removeImageSuccess(response.data))
                    } else {
                        dispatch(removeImageFailure(response))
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
        })
    })
});

export const {
    useGetProfileQuery,
    useUpdateUserProfileMutation,
    useUploadImageMutation,
    useViewUploadedImageMutation,
    useRemoveUploadedImageMutation
} = profileApiSlice;
