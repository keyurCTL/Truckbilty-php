import { createSlice } from "@reduxjs/toolkit";
import { UnitsState } from "./unitsState";

const initialState: UnitsState = {
  units: [],
}

const unitsSlice = createSlice({
  name: 'units',
  initialState,
  reducers: {
    // Get Units List Handle
    getUnitsListSuccess(state, action) {
      state.units = action.payload;
    },
    getUnitsListFailure(state) {
      state.units = [];
    },
    // Create Unit Handle
    createUnitSuccess(state, action) {
      state.units = action.payload;
    },
    createUnitFailure(state) {
      state.units = [];
    },
    // Update Unit By ID Handle
    updateUnitSuccess(state, action) {
      state.units = action.payload;
    },
    updateUnitFailure(state) {
      state.units = [];
    }
  }
})

export const {
  getUnitsListSuccess,
  getUnitsListFailure,
  createUnitSuccess,
  createUnitFailure,
  updateUnitSuccess,
  updateUnitFailure
} = unitsSlice.actions;

const unitsReducer = unitsSlice.reducer;
export default unitsReducer;