import { createSlice } from "@reduxjs/toolkit";

interface Settings {
     id: number | null;
     name: string | null;
     name_value: string | null;
     value: string | null;
     user_id: number | null;
}

const initialState : Settings = {
     id: null,
     name: null,
     name_value: null,
     value: null,
     user_id: null
}

const settingsSlice = createSlice({
     name: 'settings',
     initialState: initialState,
     reducers: {
          // Get All Settings Handle
          getSettingsSuccess(state, action) {
               state.id = action.payload.id;
               state.name = action.payload.name;
               state.name_value = action.payload.name_value;
               state.value = action.payload.value;
               state.user_id = action.payload.user_id;
          },
          getSettingsFailure(state) {
               state.id = null;
               state.name = null;
               state.name_value = null;
               state.value = null;
               state.user_id = null;
          },
          // Update Setting By Id Handle
          updateSettingByIdSuccess(state, action) {
               state.id = action.payload.id;
               state.name = action.payload.name;
               state.name_value = action.payload.name_value;
               state.value = action.payload.value;
               state.user_id = action.payload.user_id;
          },
          updateSettingByIdFailure(state) {
               state.id = null;
               state.name = null;
               state.name_value = null;
               state.value = null;
               state.user_id = null;
          },

          // Bulk update Settings
          bulkUpdateSettingsSuccess(state, action) {
               state.name_value = action.payload.name_value;
               state.value = action.payload.value;
          },
          bulkUpdateSettingsFailure(state) {
               state.id = null;
               state.name = null;
               state.name_value = null;
               state.value = null;
               state.user_id = null;
          }
     }
})

export const {
     getSettingsSuccess,
     getSettingsFailure,
     updateSettingByIdSuccess,
     updateSettingByIdFailure,
     bulkUpdateSettingsSuccess,
     bulkUpdateSettingsFailure
} = settingsSlice.actions

const settingsReducer = settingsSlice.reducer;
export default settingsReducer;