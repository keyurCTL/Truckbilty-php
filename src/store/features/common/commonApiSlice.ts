import { createApi } from '@reduxjs/toolkit/query/react';
import { toast } from 'react-toastify';
import { baseQueryWithReauth } from '../../services/apiBase';
import i18n from '../../../translations/i18n';
import { ExportExcelCredentials, ExportFileCredentials, ExportPDFCredentials, RTKApiResponse } from '../../../types/common';
import { getUserCompaniesFailure, getUserCompaniesSuccess } from './commonSlice';
import { saveFile, showCatchError } from '../../../lib/utils';

// API Slice using baseQueryWithReauth
export const commonApiSlice = createApi({
    reducerPath: 'commonApiSlice',
    baseQuery: baseQueryWithReauth,
    endpoints: (builder) => ({
        getUserCompanies: builder.query({
            query: () => ({
                // url: `user-companies?userId=${userId}`,
                url: `user-companies-branches`,
                method: 'GET',
            }),
            async onQueryStarted(credentials, { dispatch, queryFulfilled }) {
                try {
                    const response: RTKApiResponse = await queryFulfilled;
                    if (response?.data?.success) {
                        // toast.success(response?.data?.message);
                        dispatch(getUserCompaniesSuccess({
                            companies: response?.data?.data?.companies,
                            branches: response?.data?.data?.branches,
                        }))
                    } else {
                        toast.error(response?.data?.message);
                        dispatch(getUserCompaniesFailure())
                    }
                } catch ({ error }) {
                    showCatchError(error)
                }
            },
        }),
        sendToEmail: builder.mutation({
            query: (credentials: ExportFileCredentials) => ({
                url: `export-file`,
                method: 'POST',
                body: { ...credentials },
            }),
            async onQueryStarted(credentials, { dispatch, queryFulfilled, getState, extra }) {
                try {
                    const awaitResponse: RTKApiResponse = await queryFulfilled;
                    const response = awaitResponse?.data;
                    if (response.success) {
                        toast.success(response?.message)
                    }else{
                        toast.error(response?.message)
                    }

                } catch ({ error }) {
                    showCatchError(error)
                }
            },
        }),
        exportFile: builder.mutation({
            query: (credentials: ExportFileCredentials) => ({
                url: `export-file`,
                method: 'POST',
                body: { ...credentials },
                responseHandler: (response) => response.blob()
            }),
            async onQueryStarted(credentials, { dispatch, queryFulfilled, getState, extra }) {
                try {
                    const awaitResponse: RTKApiResponse = await queryFulfilled;
                    const response = awaitResponse?.data;

                    // Check if the response is a Blob (PDF file data)
                    if (response instanceof Blob) {
                        console.log("Response is a Blob", response);
                        // Trigger the file save
                        await saveFile(response, `${credentials.modelName}`, `${credentials.fileType == "pdf" ? "pdf" : credentials.fileType == "excel" ? "xlsx" : "csv"}`);
                    } else {
                        toast.error(i18n.t("error_unexpected_response"));
                    }

                } catch ({ error }) {
                    showCatchError(error)
                }
            },
        }),
        exportPDF: builder.mutation({
            query: (credentials: ExportPDFCredentials) => ({
                url: `generate/pdf`,
                method: 'POST',
                body: { ...credentials },
                responseHandler: (response) => response.blob()
            }),
            async onQueryStarted(credentials, { dispatch, queryFulfilled, getState, extra }) {
                try {
                    const awaitResponse: RTKApiResponse = await queryFulfilled;
                    const response = awaitResponse?.data;

                    // Check if the response is a Blob (PDF file data)
                    if (response instanceof Blob) {
                        console.log("Response is a Blob", response);
                        // Trigger the file save
                        await saveFile(response, `${credentials.modelName}`, 'pdf');
                    } else {
                        toast.error(i18n.t("error_unexpected_response"));
                    }

                } catch ({ error }) {
                    showCatchError(error)
                }
            },
        }),
        exportExcel: builder.mutation({
            query: (credentials: ExportExcelCredentials) => ({
                url: `generate/excel`,
                method: 'POST',
                body: { ...credentials },
                responseHandler: (response) => response.blob(),
            }),
            async onQueryStarted(credentials, { queryFulfilled }) {
                try {
                    const awaitResponse: RTKApiResponse = await queryFulfilled;
                    const response = awaitResponse?.data;

                    // Check if response is a valid Blob, especially for PDFs
                    if (response instanceof Blob) {
                        await saveFile(response, `${credentials.modelName}`, 'xlsx');
                    } else {
                        // Handle unexpected response (not a Blob)
                        toast.error(i18n.t("error_unexpected_response"));
                    }
                } catch ({ error }) {
                    showCatchError(error)
                }
            },
        }),
        exportCSV: builder.mutation({
            query: (credentials: ExportExcelCredentials) => ({
                url: `generate/csv`,
                method: 'POST',
                body: { ...credentials },
                responseHandler: (response) => response.blob(),
            }),
            async onQueryStarted(credentials, { queryFulfilled }) {
                try {
                    const awaitResponse: RTKApiResponse = await queryFulfilled;
                    const response = awaitResponse?.data;

                    // Check if response is a valid Blob, especially for PDFs
                    if (response instanceof Blob) {
                        await saveFile(response, `${credentials.modelName}`, 'csv');
                    } else {
                        // Handle unexpected response (not a Blob)
                        toast.error(i18n.t("error_unexpected_response"));
                    }
                } catch ({ error }) {
                    showCatchError(error)
                }
            },
        }),
    }),
});

export const { useGetUserCompaniesQuery, useExportPDFMutation, useExportExcelMutation, useExportCSVMutation, useExportFileMutation, useSendToEmailMutation } = commonApiSlice;
