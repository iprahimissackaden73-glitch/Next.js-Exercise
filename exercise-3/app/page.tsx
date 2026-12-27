
"use client";

import { useState } from "react";

export default function Home() {
  // Email state
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  // Password state
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Password validation
  function handlePassword() {
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
    } else {
      setError("");
    }
  }

  // Form submission
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Validate password
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setError("");

    try {
      const response = await fetch("/api/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });

      if (response.ok) {
        setMessage("Thanks for submitting!");
        setEmail("");
        setPassword("");
      } else {
        setMessage("Something went wrong!");
      }
    } catch {
      setMessage("Server connection failed!");
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 px-4">

      <div className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-8 shadow-2xl">

        <h1 className="mb-2 text-3xl font-bold text-white">
          Registration Form
        </h1>

        <p className="mb-8 text-sm text-slate-400">
          Enter your email and password below.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email Field */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@gmail.com"
              required
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
            />
          </div>

          {/* Password Field */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-200">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              placeholder="Enter password"
              required
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30"
            />

            {/* Password Error */}
            {error && (
              <p className="mt-2 text-sm text-red-400">
                {error}
              </p>
            )}

          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-500 active:scale-[0.98]"
          >
            Submit
          </button>

          {/* Success / Server Message */}
          {message && (
            <p className="rounded-lg bg-green-500/10 p-3 text-center text-sm font-medium text-green-400">
              {message}
            </p>
          )}

        </form>
      </div>
    </main>
  );
}
