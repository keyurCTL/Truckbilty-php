import { BaseQueryApi, fetchBaseQuery, FetchArgs } from '@reduxjs/toolkit/query/react';
import { refreshTokenSuccess } from '../features/auth/authSlice';
import { APP_API_BASE_URL } from '../../lib/config';
import i18n from '../../translations/i18n';
import cookieService from './cookie.service';
import { toast } from 'react-toastify';

let isRefreshing = false;
let failedQueue: { resolve: (value?: unknown) => void; reject: (reason?: any) => void }[] = [];

const processQueue = (error: any, token: string | null) => {
    failedQueue.forEach(prom => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve(token);
        }
    });
    failedQueue = [];
};

export const baseQuery = fetchBaseQuery({
    baseUrl: APP_API_BASE_URL,
    credentials: "include",
    timeout: 6000,
    prepareHeaders: (headers, { getState, endpoint }) => {
        const token = (getState() as any).auth.token;        
        // headers.set("Access-Control-Allow-Origin", `${APP_API_BASE_URL}`);
        if(endpoint !== "uploadImage" && endpoint !== "uploadCompanyImage" && endpoint !== "uploadBranchImage"){
            headers.set("Content-Type", "application/json");
        }
        console.log("endpoint", endpoint);
        
        // headers.set("accept-language", `${i18n.language}`);
        // headers.set("x-lang", `${i18n.language}`);
        if (token) {
            headers.set('authorization', `Bearer ${token}`);
        }
        return headers;
    },
    mode: "cors",
});

export const baseQueryWithReauth = async (
    args: string | FetchArgs,
    api: BaseQueryApi,
    extraOptions: unknown
) => {
    let result = await baseQuery(args, api, extraOptions);
    
    if (result?.error?.status === 401) {
        const state = api.getState() as any;
        const rememberMe = state.auth.rememberMe;

        if (!isRefreshing) {
            isRefreshing = true;
            try {
                const refreshResult: any = await baseQuery('/auth/user/refresh-token', api, extraOptions);
                const response = refreshResult?.data;
                
                if (response?.statusCode !== 403 && response?.success) {
                    const newAccessToken = response.data.accessToken;
                    console.log("newAccessToken", newAccessToken);
                    
                    api.dispatch(refreshTokenSuccess({ accessToken: newAccessToken }));
                    
                    if (rememberMe) {
                        cookieService.setCookie("user_session", newAccessToken, 30);
                    } else {
                        cookieService.setCookie("user_session", newAccessToken);
                    }
                    
                    processQueue(null, newAccessToken);
                    result = await baseQuery(args, api, extraOptions);
                } else {
                    throw new Error("Refresh token invalid");
                }
            } catch (err) {
                processQueue(err, null);
                // api.dispatch(logout());
                toast.info(i18n.t("message_user_session_expired"));
            } finally {
                isRefreshing = false;
            }
        } else {
            result = await new Promise((resolve, reject) => {
                failedQueue.push({ resolve, reject });
            }).then(token => {
                if (token) {
                    return baseQuery(args, api, extraOptions);
                }
            }).catch(() => {
                // api.dispatch(logout());
                toast.info(i18n.t("message_user_session_expired"));
                return result;
            });
        }
    }
    
    // if (result?.error && result?.error?.status !== 401) {
    //     console.log("RESULT", result.error);
        
    //     toast.error(result?.error?.data?.message ?? "An error occurred");
    // }

    return result;
};
