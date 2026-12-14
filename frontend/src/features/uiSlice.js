import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui",
  initialState: { toast: "" },
  reducers: { setToast: (state, action) => void (state.toast = action.payload) },
});

export const { setToast } = uiSlice.actions;
export const showToast = (message) => (dispatch) => {
  dispatch(setToast(message));
  setTimeout(() => dispatch(setToast("")), 2500);
};
export default uiSlice.reducer;
