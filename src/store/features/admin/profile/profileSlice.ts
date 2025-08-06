import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import { ProfileState } from "./profileState";

const initialState: ProfileState = {
     profile: {
          id: null,
          default_rbac_company: null,
          default_rbac_branch: null,
          default_company_id: null,
          default_branch_id: null,
          username: null,
          auth_key: null,
          first_name: null,
          last_name: null,
          email: null,
          mobile: null,
          status: null,
          last_login: null,
          internet_access: null,
          login_method: null,
          login_oauth_secret: null,
          profile_image: null,
          sign_image: null,
          created_at: null,
          updated_at: null,
     },
     company: {
          id: null,
          name: null,
          tagline: null,
          riskline: null,
          address: null,
          landmark: null,
          city: null,
          district: null,
          pincode: null,
          statename: null,
          mobile: null,
          mobile1: null,
          mobile2: null,
          mobile3: null,
          website: null,
          email: null,
          pan_no: null,
          tan_no: null,
          gst_no: null,
          cin_no: null,
          member_id: null,
          bank_name: null,
          bank_branch: null,
          bank_account_no: null,
          bank_ifsc_code: null,
          isGST: 0,
          logo_image: null,
          watermark_image: null,
          letterhead: null,
          letterfoot: null,
          status: null,
     },
     isImageUpdated: false,
};


const profileSlice = createSlice({
     name: 'userProfile',
     initialState: initialState,
     reducers: {
          // Add reducers here

          // GET User Profile handle
          getProfileSuccess: (state, action: PayloadAction<ProfileState>) => {
               state.profile = action.payload.profile;
               state.company = action.payload.company;
          },
          getProfileFailure: (state) => {
               state.profile = null;
               state.company = null;
          },

          // Update User Profile handle
          updateProfileSuccess: (state, action) => {
               console.log("action.payload", action.payload);
               
               state.profile = action.payload;
          },
          updateProfileFailure: (state) => {
               state.profile = null;
               state.company = null;
          },

          // Upload Image (Profile and Signature) Handle 
          uploadImageSuccess: (state, action: PayloadAction<ProfileState>) => {
               state.profile = action.payload.profile;
               state.company = action.payload.company;
               state.isImageUpdated = true;
          },
          uploadImageFailure: (state) => {
               state.profile = null;
          },

          // View Uploaded Image Handle
          viewImageSuccess: (state, action: PayloadAction<ProfileState>) => {
               state.profile = action.payload.profile;
               state.company = action.payload.company;
          },
          viewImageFailure: (state) => {
               state.profile = null;
          },

          // Remove Uploaded Image Handle
          removeImageSuccess: (state, action: PayloadAction<ProfileState>) => {
               state.profile = action.payload.profile;
               state.company = action.payload.company;
          },
          removeImageFailure: (state) => {
               state.profile = null;
          },
     }
})

export const {
     getProfileSuccess,
     getProfileFailure,
     updateProfileSuccess,
     updateProfileFailure,
     uploadImageSuccess,
     uploadImageFailure,
     viewImageSuccess,
     viewImageFailure,
     removeImageSuccess,
     removeImageFailure
} = profileSlice.actions

const profileReducer = profileSlice.reducer;
export default profileReducer;