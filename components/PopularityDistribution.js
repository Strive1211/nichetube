"use client";

const categories = [
  {
    name: "Underground",
    range: "Under 1K",
    min: 0,
    max: 1000,
    color: "#a855f7",
  },
  {
    name: "Hidden Gems",
    range: "1K-10K",
    min: 1000,
    max: 10000,
    color: "#3b82f6",
  },
  {
    name: "Niche",
    range: "10K-100K",
    min: 10000,
    max: 100000,
    color: "#22c55e",
  },
  {
    name: "Established",
    range: "100K-1M",
    min: 100000,
    max: 1000000,
    color: "#eab308",
  },
  {
    name: "Mainstream",
    range: "1M-10M",
    min: 1000000,
    max: 10000000,
    color: "#f97316",
  },
  {
    name: "Mega Creators",
    range: "10M+",
    min: 10000000,
    max: Infinity,
    color: "#ef4444",
  },
];

export default function PopularityDistribution({
  channels = [],
}) {
  const validChannels = channels.filter(
    (channel) =>
      typeof channel.subscriberCount === "number" &&
      Number.isFinite(channel.subscriberCount) &&
      channel.subscriberCount >= 0
  );

  const total = validChannels.length;

  return (
    <section className="border border-slate-800 bg-slate-900 p-4">

      <style>{`
        @keyframes growBar {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }

        .popularity-bar {
          transform-origin: left;
          animation: growBar 1.2s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .popularity-bar {
            animation: none;
          }
        }
      `}</style>

      <h2 className="text-lg font-bold">
        Channel popularity
      </h2>

      <p className="mt-1 text-xs text-slate-400">
        Breakdown of analyzed channels
      </p>

      <div className="mt-4 space-y-3">

        {categories.map((category, index) => {
          const count = validChannels.filter(
            (channel) =>
              channel.subscriberCount >= category.min &&
              channel.subscriberCount < category.max
          ).length;

          const percentage =
            total > 0 ? (count / total) * 100 : 0;

          return (
            <div key={category.name}>

              <div className="mb-1 flex items-center justify-between gap-2">

                <div className="flex flex-wrap items-center gap-2">

                  <div
                    className="h-2.5 w-2.5"
                    style={{
                      backgroundColor: category.color,
                    }}
                  />

                  <span className="text-xs font-bold">
                    {category.name}
                  </span>

                  <span className="text-[11px] text-slate-400">
                    {category.range}
                  </span>

                </div>

                <span className="shrink-0 text-xs text-slate-300">
                  {count} | {percentage.toFixed(1)}%
                </span>

              </div>

              <div className="h-2.5 w-full bg-slate-800">

                <div
                  className="popularity-bar h-full"
                  style={{
                    width: `${percentage}%`,
                    backgroundColor: category.color,
                    animationDelay: `${index * 100}ms`,
                  }}
                />

              </div>

            </div>
          );
        })}

      </div>

      <div className="mt-4 border-t border-slate-700 pt-3 text-xs text-slate-400">
        Channels analyzed: {total.toLocaleString()}
      </div>

    </section>
  );
}