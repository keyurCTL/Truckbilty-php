import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery, baseQueryWithReauth } from './apiBase';

// API Slice using baseQueryWithReauth
export const securedApiSlice = createApi({
    reducerPath: 'securedApi',
    baseQuery: baseQueryWithReauth,
    endpoints: (builder) => ({
        getSecureData: builder.query({
            query: () => '/secure-data',
        }),
        postSecureData: builder.mutation({
            query: (body) => ({
                url: '/secure-data',
                method: 'POST',
                body,
            }),
        }),
    }),
});

// API Slice using baseQuery (without re-auth)
export const publicApiSlice = createApi({
    reducerPath: 'publicApi',
    baseQuery: baseQuery, // Use the basic baseQuery without re-authentication
    endpoints: (builder) => ({
        getPublicData: builder.query({
            query: () => '/public-data',
        }),
    }),
});

export const { useGetSecureDataQuery, usePostSecureDataMutation } = securedApiSlice;
export const { useGetPublicDataQuery } = publicApiSlice;
