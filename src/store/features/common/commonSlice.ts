import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { CommonState, GetUserCompaniesSuccessActionPayload } from '../../../types/common';

const initialState: CommonState = {
  companies: [],
  branches: [],
};

const commonSlice = createSlice({
  name: 'common',
  initialState: initialState,
  reducers: {
    getUserCompaniesSuccess: (state, action: PayloadAction<GetUserCompaniesSuccessActionPayload>) => {
      const { companies,branches } = action.payload
      state.companies = [...companies]
      state.branches = [...branches]
    },
    getUserCompaniesFailure: (state) => {
      state.companies = []
    },
  }
});

export const {
  getUserCompaniesSuccess,
  getUserCompaniesFailure,
} = commonSlice.actions;

const commonReducer = commonSlice.reducer;
export default commonReducer;
