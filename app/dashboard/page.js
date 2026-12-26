"use client";

import { useEffect, useState } from "react";
import { signIn, signOut } from "next-auth/react";
import Logo from "@/components/Logo";
import ClimbExperience from "@/components/ClimbExperience";
import PopularityDistribution from "@/components/PopularityDistribution";
import { calculateNicheness } from "@/lib/nicheness";

function AnimatedNumber({ value }) {
  const [number, setNumber] = useState(0);

  useEffect(() => {
    let animation;
    let start = null;

    function animate(timestamp) {
      if (start === null) start = timestamp;

      const progress = Math.min(
        (timestamp - start) / 1500,
        1
      );

      const eased = 1 - Math.pow(1 - progress, 3);

      setNumber(Math.round(value * eased));

      if (progress < 1) {
        animation = requestAnimationFrame(animate);
      }
    }

    animation = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animation);
  }, [value]);

  return number.toLocaleString();
}

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadSubscriptions() {
      try {
        const response = await fetch(
          "/api/subscriptions",
          {
            cache: "no-store",
            signal: controller.signal,
          }
        );

        if (response.status === 401) {
          throw new Error(
            "Your session has expired. Please reconnect YouTube."
          );
        }

        if (!response.ok) {
          throw new Error(
            "Unable to retrieve your subscriptions."
          );
        }

        setData(await response.json());
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadSubscriptions();

    return () => controller.abort();
  }, []);

  const channels = data?.channels ?? [];

  const analyzedChannels = channels.filter(
    (channel) =>
      Number.isFinite(channel.subscriberCount) &&
      channel.subscriberCount >= 0
  );

  const unavailableCount =
    channels.length - analyzedChannels.length;

  const recentChannels = [...channels]
    .sort(
      (a, b) =>
        new Date(b.subscribedAt) -
        new Date(a.subscribedAt)
    )
    .slice(0, 6);

  const score = calculateNicheness(analyzedChannels);

  return (
    <main className="min-h-screen bg-slate-950 text-white">

      <style>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .fade-up {
          animation: fadeUp 0.5s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .fade-up {
            animation: none;
          }
        }
      `}</style>

      {/* Navigation */}
      <header className="border-b border-slate-800">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2">

          <Logo />

          <button
            onClick={() =>
              signOut({ callbackUrl: "/" })
            }
            className="border border-slate-700 px-4 py-2 text-xs transition hover:border-red-500 hover:text-red-400"
          >
            Sign out
          </button>

        </div>
      </header>

      <div className="mx-auto max-w-7xl px-5 py-3">

        {/* Loading */}
        {loading && (
          <div className="flex min-h-[65vh] flex-col items-center justify-center">

            <svg
              viewBox="0 0 100 100"
              className="h-20 w-20 motion-safe:animate-bounce"
              shapeRendering="crispEdges"
              aria-hidden="true"
            >
              <path
                d="M10 90 V80 H20 V70 H30 V60
                   H40 V40 H45 V20 H55 V40
                   H60 V60 H70 V70 H80 V80
                   H90 V90 Z"
                fill="#64748b"
              />

              <path
                d="M45 20 H55 V40 H60 V60
                   H50 V50 H40 V40 H45 Z"
                fill="#e2e8f0"
              />

              <rect
                x="50"
                y="5"
                width="2"
                height="15"
                fill="#ffffff"
              />

              <rect
                x="52"
                y="5"
                width="12"
                height="7"
                fill="#ef4444"
              />
            </svg>

            <h2 className="mt-4 text-xl font-bold">
              Preparing your expedition...
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Retrieving your YouTube subscriptions
            </p>

            <div className="mt-5 flex gap-2">
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="h-3 w-3 motion-safe:animate-pulse bg-amber-400"
                  style={{
                    animationDelay: `${i * 150}ms`,
                  }}
                />
              ))}
            </div>

          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="mx-auto mt-12 max-w-lg border border-red-500/30 bg-red-500/5 p-6 text-center">

            <h2 className="text-xl font-bold text-red-400">
              Expedition interrupted
            </h2>

            <p className="mt-3 text-slate-300">
              {error}
            </p>

            <button
              onClick={() =>
                signIn("google", {
                  callbackUrl: "/dashboard",
                })
              }
              className="mt-5 bg-amber-400 px-6 py-3 font-bold text-slate-950"
            >
              Reconnect YouTube
            </button>

          </div>
        )}

        {/* Dashboard */}
        {!loading && !error && data && (
          <>

            {/* Welcome */}
            <section className="fade-up mb-3 flex flex-wrap items-center justify-between gap-2">

              <h1 className="text-xl font-black">
                Welcome, climber.
              </h1>

              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-400">
                Your expedition
              </p>

            </section>

            {/* Two-column layout */}
            <div className="grid items-start gap-4 lg:grid-cols-[0.85fr_1.15fr]">

              {/* Left column */}
              <div className="min-w-0 space-y-3">

                {/* Subscription count */}
                <div className="fade-up border border-slate-800 bg-slate-900 px-4 py-3">

                  <div className="flex items-center justify-between gap-4">

                    <div>
                      <p className="text-xs uppercase tracking-widest text-slate-400">
                        Total subscriptions
                      </p>

                      <p className="mt-1 text-[11px] text-slate-400">
                        Your YouTube account
                      </p>
                    </div>

                    <p className="font-mono text-4xl font-bold text-amber-400">
                      <AnimatedNumber
                        value={
                          data.totalSubscriptions ??
                          channels.length
                        }
                      />
                    </p>

                  </div>

                </div>

                {/* Popularity distribution */}
                <section className="fade-up">

                  <PopularityDistribution
                    channels={analyzedChannels}
                  />

                  {unavailableCount > 0 && (
                    <p className="mt-2 text-[11px] text-slate-400">
                      {unavailableCount.toLocaleString()} channels
                      excluded because subscriber counts are unavailable.
                    </p>
                  )}

                </section>

              </div>

              {/* Right column */}
              <section className="fade-up min-w-0">

                {score !== null ? (
                  <ClimbExperience score={score} />
                ) : (
                  <div className="flex min-h-[300px] flex-col items-center justify-center border border-slate-800 bg-slate-900 p-6 text-center">

                    <h2 className="text-xl font-bold text-amber-400">
                      Ascent unavailable
                    </h2>

                    <p className="mt-3 text-sm text-slate-400">
                      No subscriber counts are available
                      to calculate your score.
                    </p>

                  </div>
                )}

              </section>

            </div>

            {/* Recent subscriptions */}
            <section className="mt-3">

              <h2 className="text-lg font-bold">
                Your recent subscriptions
              </h2>

              {recentChannels.length === 0 && (
                <p className="mt-2 text-sm text-slate-400">
                  No subscriptions found.
                </p>
              )}

              <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">

                {recentChannels.map((channel, index) => (
                  <a
                    key={channel.channelId ?? index}
                    href={`https://www.youtube.com/channel/${channel.channelId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="fade-up min-w-0 border border-slate-800 bg-slate-900 p-2 text-center transition hover:border-amber-400/60"
                    style={{
                      animationDelay: `${index * 100}ms`,
                    }}
                  >

                    {channel.thumbnail && (
                      <img
                        src={channel.thumbnail}
                        alt=""
                        className="mx-auto h-9 w-9 rounded-full object-cover"
                      />
                    )}

                    <h3
                      className="mt-2 truncate text-xs font-bold"
                      title={channel.title}
                    >
                      {channel.title}
                    </h3>

                    <div className="mt-1 space-y-1 text-[11px] text-slate-400">

                      <p>
                        {channel.subscriberCount == null
                          ? "Unavailable"
                          : Number(
                              channel.subscriberCount
                            ).toLocaleString()}{" "}
                        subscribers
                      </p>

                      <p>
                        {channel.viewCount == null
                          ? "Unavailable"
                          : Number(
                              channel.viewCount
                            ).toLocaleString()}{" "}
                        views
                      </p>

                      {channel.subscribedAt && (
                        <p>
                          {new Date(
                            channel.subscribedAt
                          ).toLocaleDateString()}
                        </p>
                      )}

                    </div>

                  </a>
                ))}

              </div>

            </section>

          </>
        )}

      </div>

      <footer className="mt-2 border-t border-slate-800 px-5 py-2 text-center text-[11px] text-slate-400">
        NicheTube | Independent project. Not affiliated with YouTube.
      </footer>

    </main>
  );
}