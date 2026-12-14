import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api, getToken, setToken } from "../services/api.js";

export const bootstrapAuth = createAsyncThunk("auth/bootstrap", async () => (getToken() ? api.get("/users/me") : null));

export const authenticate = createAsyncThunk("auth/authenticate", async ({ mode, ...body }) => {
  const data = await api.post(mode === "login" ? "/auth/login" : "/auth/register", { ...body, role: mode });
  setToken(data.token);
  return data.user;
});

export const saveProfile = createAsyncThunk("auth/saveProfile", (body) => api.put("/users/me", body));

export const submitDocument = createAsyncThunk("auth/submitDocument", ({ file, docKind }) => {
  const form = new FormData();
  form.append("docKind", docKind);
  form.append("file", file);
  return api.post("/users/me/document", form);
});

const authSlice = createSlice({
  name: "auth",
  initialState: { user: null, ready: false },
  reducers: {
    logout(state) {
      setToken(null);
      state.user = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(bootstrapAuth.fulfilled, (state, action) => void ((state.user = action.payload), (state.ready = true)))
      .addCase(bootstrapAuth.rejected, (state) => {
        setToken(null);
        state.ready = true;
      })
      .addMatcher((a) => [authenticate.fulfilled, saveProfile.fulfilled, submitDocument.fulfilled].some((t) => t.match(a)), (state, action) => void (state.user = action.payload));
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
