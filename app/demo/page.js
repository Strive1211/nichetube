"use client";

import { useState } from "react";
import Link from "next/link";
import { demoProfiles } from "@/lib/demoData";
import { calculateNicheness } from "@/lib/nicheness";
import ClimbExperience from "@/components/ClimbExperience";
import PopularityDistribution from "@/components/PopularityDistribution";
import Logo from "@/components/Logo";

export default function DemoPage() {
  const [selectedProfile, setSelectedProfile] =
    useState("balanced");

  const [animationKey, setAnimationKey] = useState(0);

  const profile = demoProfiles[selectedProfile];
  const channels = profile.channels;
  const score = calculateNicheness(channels);

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-white md:p-8">
      <header className="mx-auto flex max-w-6xl items-center justify-between">
        <Logo />

        <Link
          href="/"
          className="rounded-lg bg-slate-800 px-4 py-2 transition hover:bg-slate-700"
        >
          Back to home
        </Link>
      </header>

      <section className="mx-auto mt-10 max-w-6xl">

        <p className="mb-6 text-center text-sm text-amber-400">
          DEMO MODE
        </p>

        {/* Profile selector */}
        <div className="mx-auto mb-8 max-w-3xl">
          <h2 className="mb-4 text-center text-xl font-bold">
            Choose your YouTube personality
          </h2>

          <div className="grid gap-3 sm:grid-cols-3">
            {Object.entries(demoProfiles).map(
              ([key, item]) => (
                <button
                  key={key}
                  onClick={() => {
                    setSelectedProfile(key);
                    setAnimationKey((previous) => previous + 1);
                  }}
                  className={`rounded-xl border p-4 text-left transition ${
                    selectedProfile === key
                      ? "border-amber-400 bg-amber-400/10"
                      : "border-slate-800 bg-slate-900 hover:border-slate-600"
                  }`}
                >
                  <p
                    className={`font-bold ${
                      selectedProfile === key
                        ? "text-amber-400"
                        : "text-white"
                    }`}
                  >
                    {item.name}
                  </p>

                  <p className="mt-2 text-xs text-slate-400">
                    {item.description}
                  </p>
                </button>
              )
            )}
          </div>
        </div>

        {/* Mountain */}
        <div className="mx-auto max-w-2xl">
          <ClimbExperience key={animationKey} score={score} />
        </div>

        {/* Subscription count */}
        <div className="mt-8 rounded-2xl bg-slate-900 p-8">
          <p className="text-slate-400">
            Total subscriptions
          </p>

          <p className="mt-3 text-4xl font-bold">
            {channels.length}
          </p>
        </div>

        {/* Distribution */}
        <div className="mt-6">
          <PopularityDistribution channels={channels} />
        </div>

        {/* Sample channels */}
        <h2 className="mt-10 text-2xl font-bold">
          Sample subscriptions
        </h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {channels.slice(0, 6).map((channel) => (
            <div
              key={channel.title}
              className="rounded-xl bg-slate-900 p-5"
            >
              <p className="font-semibold">
                {channel.title}
              </p>

              <p className="mt-2 text-sm text-slate-400">
                {channel.subscriberCount.toLocaleString()} subscribers
              </p>
            </div>
          ))}
        </div>

      </section>
    </main>
  );
}