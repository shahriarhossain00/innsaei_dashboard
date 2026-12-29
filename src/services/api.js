import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { loggedOut } from "@/store/authSlice";

// const INNSAEI_ACCOUNT = 2;

const baseQuery = fetchBaseQuery({
  baseUrl: (import.meta.env.VITE_API_URL ?? "") + "/api/",
  prepareHeaders(headers, { getState }) {
    const access = getState().auth.tokens?.access;
    if (access) headers.set("Authorization", "Bearer " + access);
    return headers;
  },
});

async function baseQueryWithLogout(args, store, extraOptions) {
  const result = await baseQuery(args, store, extraOptions);
  if (result.error?.status === 401) store.dispatch(loggedOut());
  return result;
}

export const api = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithLogout,
  endpoints: (build) => ({
    login: build.mutation({
      query: ({ username, password }) => ({
        url: "token/",
        method: "POST",
        body: { username, password },
      }),
    }),
  }),
});

export const { useLoginMutation } = api;