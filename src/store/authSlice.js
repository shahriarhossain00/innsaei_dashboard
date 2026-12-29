import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "innsaei_tokens";

function readTokens() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

export function saveTokens(tokens) {
  if (tokens) localStorage.setItem(STORAGE_KEY, JSON.stringify(tokens));
  else localStorage.removeItem(STORAGE_KEY);
}

const authSlice = createSlice({
  name: "auth",
  initialState: { tokens: readTokens() },
  reducers: {
    loggedIn(state, action) {
      state.tokens = action.payload;
    },
    loggedOut(state) {
      state.tokens = null;
    },
  },
});

export const { loggedIn, loggedOut } = authSlice.actions;
export const selectIsLoggedIn = (state) => Boolean(state.auth.tokens);
export default authSlice.reducer;