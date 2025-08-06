import { combineReducers } from "@reduxjs/toolkit";
import storage from 'redux-persist/lib/storage';
import { PersistConfig, persistReducer } from 'redux-persist';
import { APP_BROWSER_STORAGE_KEY } from "../lib/config";
import authReducer from "./features/auth/authSlice";
import { authApiSlice } from "./features/auth/authApiSlice";
import commonReducer from "./features/common/commonSlice";
import { commonApiSlice } from "./features/common/commonApiSlice";
import profileReducer from "./features/admin/profile/profileSlice";
import { profileApiSlice } from "./features/admin/profile/profileApiSlice";
import { companyProfileApiSlice } from "./features/admin/company-profile/companyProfileApiSlice";
import companyProfileReducer from "./features/admin/company-profile/comapnyProfileSlice";
import branchReducer from "./features/admin/branch/branchSlice";
import { branchApiSlice } from "./features/admin/branch/branchAPiSlice";
import { subscriptionApiSlice } from "./features/admin/subscription/subscriptionApiSlice";
import subscriptionReducer from "./features/admin/subscription/subscriptionSlice";
import settingsReducer from "./features/admin/settings/settingsSlice";
import { settingsApiSlice } from "./features/admin/settings/settingsApiSlice";
import unitsReducer from "./features/admin/masters/units/unitsSlice";
import { unitsApiSlice } from "./features/admin/masters/units/unitsApiSlice";

const rootReducer = combineReducers({
     auth: authReducer,
     profile: profileReducer,
     company: companyProfileReducer,
     branch: branchReducer,
     subscription: subscriptionReducer,
     settings: settingsReducer,
     units: unitsReducer,
     common: commonReducer,
     [authApiSlice.reducerPath]: authApiSlice.reducer,
     [profileApiSlice.reducerPath]: profileApiSlice.reducer,
     [companyProfileApiSlice.reducerPath]: companyProfileApiSlice.reducer,
     [branchApiSlice.reducerPath]: branchApiSlice.reducer,
     [subscriptionApiSlice.reducerPath]: subscriptionApiSlice.reducer,
     [settingsApiSlice.reducerPath]: settingsApiSlice.reducer,
     [unitsApiSlice.reducerPath]: unitsApiSlice.reducer,
     [commonApiSlice.reducerPath]: commonApiSlice.reducer,
})

const persistConfig: PersistConfig<unknown> = {
    key: `${APP_BROWSER_STORAGE_KEY}`,
    version: 1,
    storage,
    whitelist: [
        "auth",
        // "profile"
    ],
    blacklist: [
        "common",
        authApiSlice.reducerPath,
        profileApiSlice.reducerPath,
        companyProfileApiSlice.reducerPath,
        branchApiSlice.reducerPath,
        subscriptionApiSlice.reducerPath,
        settingsApiSlice.reducerPath,
        unitsApiSlice.reducerPath,
    ]
}


export const persistedReducer: any = persistReducer(persistConfig, rootReducer)