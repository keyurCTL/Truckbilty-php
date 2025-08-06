import { createSlice } from "@reduxjs/toolkit";
import { CompanyProfileState } from "./companyProfileState";

const initialState: CompanyProfileState = {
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
          status: 1,
     },
     isImageUpdated: false,
}

const companyProfileSlice = createSlice({
     name: 'companyProfile',
     initialState: initialState,
     reducers: {
          // View Company Handle
          viewCompanyProfileSuccess: (state, action) => {
               state.company = action.payload;
          },
          viewCompanyProfileFailure: (state) => {
               state.company = null;
          },

          // Update Company Handle
          updateCompanyProfileSuccess: (state, action) => {
               state.company = action.payload;
          },
          updateCompanyProfileFailure: (state) => {
               state.company = null;
          },

          // Upload Company Image Handle 
          uploadCompanyImageSuccess: (state, action) => {
               state.company = action.payload;
               state.isImageUpdated = true;
          },
          uploadCompanyImageFailure: (state) => {
               state.company = null;
          },

          // View Uploaded Company Image Handle
          viewCompanyImageSuccess: (state, action) => {
               state.company = action.payload;
          },
          viewCompanyImageFailure: (state) => {
               state.company = null;
          },

          // Remove Uploaded Company Image Handle
          removeCompanyImageSuccess: (state, action) => {
               state.company = action.payload;
          },
          removeCompanyImageFailure: (state) => {
               state.company = null;
          },
     }
})

export const {
     viewCompanyProfileSuccess,
     viewCompanyProfileFailure,
     updateCompanyProfileSuccess,
     updateCompanyProfileFailure,
     uploadCompanyImageSuccess,
     uploadCompanyImageFailure,
     viewCompanyImageSuccess,
     viewCompanyImageFailure,
     removeCompanyImageSuccess,
     removeCompanyImageFailure
} = companyProfileSlice.actions

const companyProfileReducer = companyProfileSlice.reducer;
export default companyProfileReducer;
