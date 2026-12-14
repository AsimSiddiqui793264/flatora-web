import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
  name: "search",
  initialState: { criteria: {}, here: null },
  reducers: {
    setCriteria: (state, action) => void (state.criteria = action.payload),
    setHere: (state, action) => void (state.here = action.payload),
    clearSearch: (state) => void ((state.criteria = {}), (state.here = null)),
  },
});

export const { setCriteria, setHere, clearSearch } = searchSlice.actions;
export default searchSlice.reducer;
