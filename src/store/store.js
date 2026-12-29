import { configureStore } from "@reduxjs/toolkit";
import { api } from "@/services/api";
import authReducer, { saveTokens } from "@/store/authSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
});

let savedTokens = store.getState().auth.tokens;

store.subscribe(() => {
  const { tokens } = store.getState().auth;
  if (tokens === savedTokens) return;
  savedTokens = tokens;
  saveTokens(tokens);
});