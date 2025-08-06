import { configureStore } from '@reduxjs/toolkit';
import { persistedReducer } from './mainReducer';
import { FLUSH, PAUSE, PERSIST, persistStore, PURGE, REGISTER, REHYDRATE } from 'redux-persist';
import { APP_MODE } from '../lib/config';
import { authApiSlice } from './features/auth/authApiSlice';
import { commonApiSlice } from './features/common/commonApiSlice';
import { profileApiSlice } from './features/admin/profile/profileApiSlice';
import { companyProfileApiSlice } from './features/admin/company-profile/companyProfileApiSlice';
import { branchApiSlice } from './features/admin/branch/branchAPiSlice';
import { subscriptionApiSlice } from './features/admin/subscription/subscriptionApiSlice';
import { settingsApiSlice } from './features/admin/settings/settingsApiSlice';
import { unitsApiSlice } from './features/admin/masters/units/unitsApiSlice';

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER, "commonApiSlice/executeMutation/fulfilled"],
      },
    }).concat(
     authApiSlice.middleware,
     profileApiSlice.middleware,
     companyProfileApiSlice.middleware,
     branchApiSlice.middleware,
     subscriptionApiSlice.middleware,
     settingsApiSlice.middleware,
     unitsApiSlice.middleware,
     commonApiSlice.middleware,
    ),
  devTools: APP_MODE,
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;

export default store;
export const persistor = persistStore(store);