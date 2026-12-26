"use client";

import { signIn } from "next-auth/react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-6 text-white">
      <h1 className="text-6xl font-bold tracking-tight">
        Niche<span className="text-red-500">Tube</span>
      </h1>

      <p className="mb-10 mt-4 text-lg text-zinc-400">
        How niche are your YouTube subscriptions?
      </p>

      <button
        onClick={() =>
          signIn("google", {
            callbackUrl: "/dashboard",
          })
        }
        className="rounded-lg bg-white px-6 py-3 font-semibold text-black hover:bg-zinc-200"
      >
        Sign in with Google
      </button>
    </main>
  );
}