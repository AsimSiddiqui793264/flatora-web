import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../services/api.js";
import { logout } from "./authSlice.js";

export const fetchMarketplace = createAsyncThunk("market/fetch", async (_, { getState, dispatch }) => {
  const role = getState().auth.user?.role;
  if (!role) return null;
  try {
    const [properties, bookings, viewings, brokers] = await Promise.all([
      api.get("/properties"),
      api.get("/bookings"),
      api.get("/viewings"),
      role === "admin" ? api.get("/admin/brokers") : [],
    ]);
    return { properties, bookings, viewings, brokers };
  } catch (err) {
    if (err.status === 401) dispatch(logout());
    throw err;
  }
});

const marketplaceSlice = createSlice({
  name: "market",
  initialState: { properties: [], bookings: [], viewings: [], brokers: [] },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMarketplace.fulfilled, (state, action) => (action.payload ? action.payload : state))
      .addCase(logout, () => ({ properties: [], bookings: [], viewings: [], brokers: [] }));
  },
});

export default marketplaceSlice.reducer;
