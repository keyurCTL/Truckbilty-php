import { createSlice } from "@reduxjs/toolkit";
import {  BranchState } from "./branchState";

const initialState: BranchState = {
     branch: {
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

const branchSlice = createSlice({
     name: 'companyProfile',
     initialState: initialState,
     reducers: {
          // View Branch Handle
          viewBranchSuccess: (state, action) => {
               state.branch = action.payload;
          },
          viewBranchFailure: (state) => {
               state.branch = null;
          },

          // Update Branch Handle
          updateBranchSuccess: (state, action) => {
               state.branch = action.payload;
          },
          updateBranchFailure: (state) => {
               state.branch = null;
          },

          // Upload Branch Image Handle 
          uploadBranchImageSuccess: (state, action) => {
               state.branch = action.payload;
               state.isImageUpdated = true;
          },
          uploadBranchImageFailure: (state) => {
               state.branch = null;
          },

          // View Uploaded Branch Image Handle
          viewBranchImageSuccess: (state, action) => {
               state.branch = action.payload;
          },
          viewBranchImageFailure: (state) => {
               state.branch = null;
          },

          // Remove Uploaded Branch Image Handle
          removeBranchImageSuccess: (state, action) => {
               state.branch = action.payload;
          },
          removeBranchImageFailure: (state) => {
               state.branch = null;
          },
     }
})

export const {
     viewBranchSuccess,
     viewBranchFailure,
     updateBranchSuccess,
     updateBranchFailure,
     uploadBranchImageSuccess,
     uploadBranchImageFailure,
     viewBranchImageSuccess,
     viewBranchImageFailure,
     removeBranchImageSuccess,
     removeBranchImageFailure
} = branchSlice.actions

const branchReducer = branchSlice.reducer;
export default branchReducer;
