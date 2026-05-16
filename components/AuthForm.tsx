import { useState, type ChangeEvent } from "react";

type AuthFormProps = {
  onSubmit: (username: string, mode: "signin" | "signup") => void;
};

export function AuthForm({ onSubmit }: AuthFormProps) {
  const [username, setUsername] = useState("");
  const [mode, setMode] = useState<"signin" | "signup">("signin");

  return (
    <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-8 shadow-soft">
      <div className="mb-8 space-y-2 text-center">
        <p className="text-sm uppercase tracking-[0.3em] text-brand-500">Welcome to ChatVerse</p>
        <h1 className="text-3xl font-semibold text-slate-900">Real-time chat for your ideas.</h1>
        <p className="text-sm text-slate-500">Sign in or sign up to join the live community.</p>
      </div>
      <div className="space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">Username</label>
          <input
            value={username}
            onChange={(event: ChangeEvent<HTMLInputElement>) => setUsername(event.target.value)}
            placeholder="Type a username"
            className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:bg-white"
          />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setMode("signin")}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${mode === "signin" ? "bg-brand-500 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setMode("signup")}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${mode === "signup" ? "bg-brand-500 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
            >
              Sign Up
            </button>
          </div>
          <button
            type="button"
            onClick={() => onSubmit(username.trim(), mode)}
            className="rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-50"
            disabled={!username.trim()}
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
