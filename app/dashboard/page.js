"use client";

import { useEffect, useState } from "react";
import { signOut, signIn } from "next-auth/react";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadSubscriptions() {
      try {
        const response = await fetch("/api/subscriptions");
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error);
        }

        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadSubscriptions();
  }, []);

  const recentChannels = [...(data?.channels ?? [])]
    .filter((channel) => channel.subscribedAt)
    .sort(
      (a, b) =>
        new Date(b.subscribedAt) - new Date(a.subscribedAt)
    )
    .slice(0, 6);

  return (
    <main className="min-h-screen bg-zinc-950 p-8 text-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between">
        <h1 className="text-3xl font-bold">
          Niche<span className="text-red-500">Tube</span>
        </h1>

        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="rounded-lg bg-zinc-800 px-4 py-2 transition hover:bg-zinc-700"
        >
          Sign out
        </button>
      </header>

      <section className="mx-auto mt-12 max-w-6xl">
        {loading && (
          <div className="py-20 text-center">
            <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-zinc-700 border-t-red-500" />

            <p>Analyzing your subscriptions...</p>
          </div>
        )}

        {error && (
          <div className="rounded-xl bg-zinc-900 p-6">
            <p className="text-red-500">{error}</p>

            <button
              onClick={() =>
                signIn("google", {
                  callbackUrl: "/dashboard",
                })
              }
              className="mt-4 rounded-lg bg-white px-4 py-2 text-black"
            >
              Sign in again
            </button>
          </div>
        )}

        {data && (
          <>
            <h2 className="text-2xl font-bold">
              Your YouTube subscriptions
            </h2>

            <div className="mt-6 rounded-xl bg-zinc-900 p-6">
              <p className="text-zinc-400">
                Total subscriptions
              </p>

              <p className="mt-2 text-4xl font-bold">
                {data.totalSubscriptions.toLocaleString()}
              </p>
            </div>

            <h2 className="mt-10 text-2xl font-bold">
              Recent subscriptions
            </h2>

            <p className="mt-2 text-sm text-zinc-400">
              Your six most recently subscribed channels.
            </p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {recentChannels.map((channel) => (
                <a
                  key={channel.channelId}
                  href={`https://www.youtube.com/channel/${channel.channelId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-xl bg-zinc-900 p-5 transition hover:bg-zinc-800"
                >
                  {channel.thumbnail && (
                    <img
                      src={channel.thumbnail}
                      alt={channel.title}
                      className="h-14 w-14 shrink-0 rounded-full"
                    />
                  )}

                  <div className="min-w-0">
                    <p className="truncate font-semibold">
                      {channel.title}
                    </p>

                    <p className="mt-1 text-sm text-zinc-400">
                      {channel.subscriberCount != null
                        ? `${channel.subscriberCount.toLocaleString()} subscribers`
                        : "Subscriber count unavailable"}
                    </p>

                    {channel.viewCount != null && (
                      <p className="mt-1 text-sm text-zinc-400">
                        {channel.viewCount.toLocaleString()} views
                      </p>
                    )}

                    <p className="mt-2 text-xs text-zinc-500">
                      Subscribed{" "}
                      {new Date(
                        channel.subscribedAt
                      ).toLocaleDateString("en-CA", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                </a>
              ))}
            </div>

            {recentChannels.length === 0 && (
              <p className="mt-6 text-zinc-400">
                No recent subscriptions available.
              </p>
            )}
          </>
        )}
      </section>
    </main>
  );
}