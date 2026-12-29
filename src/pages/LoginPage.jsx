import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate } from "react-router";
import { useLoginMutation } from "@/services/api";
import { loggedIn, selectIsLoggedIn } from "@/store/authSlice";

const inputClass =
  "rounded-lg border border-line px-3 py-2.5 text-sm font-normal outline-none focus:border-brand focus:ring-2 focus:ring-brand/15";

function getErrorMessage({ status }) {
  if (status === 400 || status === 401) return "Wrong username or password.";
  if (status === "FETCH_ERROR") return "Could not reach the server.";
  return "Login failed (" + status + "). Please try again.";
}

export default function LoginPage() {
  const dispatch = useDispatch();
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const [login, { isLoading }] = useLoginMutation();
  const [error, setError] = useState("");

  if (isLoggedIn) return <Navigate to="/dashboard" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const { username, password } = Object.fromEntries(
      new FormData(event.currentTarget),
    );
    const { data, error: loginError } = await login({ username, password });

    if (loginError) setError(getErrorMessage(loginError));
    else if (!data?.access) setError("The server did not send a token.");
    else dispatch(loggedIn({ access: data.access, refresh: data.refresh }));
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-sidebar px-4">
      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-sm flex-col gap-5 rounded-2xl bg-white p-8 shadow-xl"
      >
        <img
          src="/innsaei-green.svg"
          alt="Innsaei"
          className="h-10 w-auto self-start"
        />

        <h1 className="text-lg font-semibold">Dashboard Login</h1>

        {error && (
          <p
            role="alert"
            className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        <label className="flex flex-col gap-1.5 text-sm font-medium">
          Username
          <input
            name="username"
            autoComplete="username"
            required
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-1.5 text-sm font-medium">
          Password
          <input
            type="password"
            name="password"
            autoComplete="current-password"
            required
            className={inputClass}
          />
        </label>

        <button
          type="submit"
          disabled={isLoading}
          className="rounded-lg bg-brand py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-dark disabled:opacity-60"
        >
          {isLoading ? "Logging in..." : "Log in"}
        </button>
      </form>
    </main>
  );
}