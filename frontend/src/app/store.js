import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/authSlice.js";
import marketReducer from "../features/marketplaceSlice.js";
import searchReducer from "../features/searchSlice.js";
import uiReducer from "../features/uiSlice.js";

const store = configureStore({
  reducer: { auth: authReducer, market: marketReducer, search: searchReducer, ui: uiReducer },
});

export default store;
