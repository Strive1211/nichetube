"use client";

import { useEffect, useState } from "react";

const TRAIL = [
  [156, 216],
  [180, 196],
  [132, 174],
  [170, 150],
  [124, 128],
  [162, 106],
  [144, 84],
  [168, 62],
  [156, 40],
];

function getPosition(score) {
  const progress =
    (Math.max(0, Math.min(100, score)) / 100) *
    (TRAIL.length - 1);

  const index = Math.min(
    Math.floor(progress),
    TRAIL.length - 2
  );

  const fraction = progress - index;

  const [x1, y1] = TRAIL[index];
  const [x2, y2] = TRAIL[index + 1];

  return {
    x: Math.round(x1 + (x2 - x1) * fraction),
    y: Math.round(y1 + (y2 - y1) * fraction),
    direction: x2 >= x1 ? 1 : -1,
  };
}

function getRank(score) {
  if (score >= 95) return "Absolute Peak";
  if (score >= 80) return "Almost Peak";
  if (score >= 60) return "Hidden Gem Hunter";
  if (score >= 40) return "Niche Explorer";
  if (score >= 20) return "Casual Climber";
  return "Base Camp";
}

function PixelClimber({ x, y, frame, direction }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <g transform={`scale(${direction * 0.85}, 0.85)`}>

        {/* Shadow */}
        <rect
          x="-6" y="0" width="12" height="2"
          fill="#0f172a" opacity="0.6"
        />

        {/* Backpack */}
        <rect
          x="-6" y="-15" width="5" height="9"
          fill="#78350f"
        />
        <rect
          x="-6" y="-14" width="2" height="7"
          fill="#d97706"
        />

        {/* Jacket */}
        <rect
          x="-3" y="-16" width="8" height="10"
          fill="#dc2626"
        />
        <rect
          x="-3" y="-16" width="3" height="8"
          fill="#ef4444"
        />

        {/* Face */}
        <rect
          x="-2" y="-22" width="6" height="6"
          fill="#f5c99b"
        />

        {/* Winter hat */}
        <rect
          x="-3" y="-24" width="8" height="4"
          fill="#fbbf24"
        />
        <rect
          x="-1" y="-26" width="4" height="2"
          fill="#fde68a"
        />

        {/* Eye */}
        <rect
          x="3" y="-20" width="1" height="1"
          fill="#111827"
        />

        {/* Arm */}
        <rect
          x="4" y="-14" width="3" height="6"
          fill="#b91c1c"
        />
        <rect
          x="5" y="-9" width="3" height="2"
          fill="#f5c99b"
        />

        {/* Walking legs */}
        <rect
          x={frame ? -4 : -2} y="-6"
          width="3" height="5" fill="#1e293b"
        />

        <rect
          x={frame ? 3 : 1} y="-6"
          width="3" height="5" fill="#334155"
        />

        {/* Boots */}
        <rect
          x={frame ? -5 : -3} y="-2"
          width="5" height="2" fill="#111827"
        />

        <rect
          x={frame ? 2 : 0} y="-2"
          width="5" height="2" fill="#111827"
        />

      </g>
    </g>
  );
}

export default function PeakMountain({ score }) {
  const [currentScore, setCurrentScore] = useState(0);
  const [frame, setFrame] = useState(0);
  const [finished, setFinished] = useState(false);

  const targetScore = Math.max(
    0,
    Math.min(100, Number(score) || 0)
  );

  useEffect(() => {
    let animation;
    let startTime = null;

    const duration = 5000;

    setCurrentScore(0);
    setFinished(false);

    function animate(timestamp) {
      if (startTime === null) startTime = timestamp;

      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const eased = 1 - Math.pow(1 - progress, 2);

      setCurrentScore(targetScore * eased);
      setFrame(Math.floor(elapsed / 150) % 2);

      if (progress < 1) {
        animation = requestAnimationFrame(animate);
      } else {
        setCurrentScore(targetScore);
        setFrame(0);
        setFinished(true);
      }
    }

    animation = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animation);
  }, [targetScore]);

  const climber = getPosition(currentScore);

  const stars = Array.from({ length: 45 }, (_, i) => ({
    x: (i * 73 + 17) % 480 - 80,
    y: (i * 31 + 11) % 110,
    size: i % 5 === 0 ? 2 : 1,
  }));

  return (
    <div className="overflow-hidden border border-slate-800 bg-slate-950">

      {/* Score HUD */}
      <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2">

        <div>
          <p className="text-xs uppercase tracking-widest text-slate-400">
            Nicheness score
          </p>

          <p className="mt-1 font-mono text-3xl font-bold text-amber-400">
            {currentScore.toFixed(1)}

            <span className="text-lg text-slate-500">
              /100
            </span>
          </p>
        </div>

        <div className="text-right">
          <p className="text-xs uppercase tracking-widest text-slate-400">
            Altitude
          </p>

          <p className="mt-1 font-mono text-3xl font-bold">
            {Math.round(currentScore * 100).toLocaleString()} m
          </p>
        </div>

      </div>

      {/* Pixel-art landscape */}
      <svg
        viewBox="-80 0 480 240"
        className="block h-[clamp(220px,36vh,320px)] w-full"
        style={{
          background:
            "linear-gradient(to bottom, #0b132b 0% 33.333%, #111e38 33.333% 66.666%, #182943 66.666% 100%)",
        }}
        shapeRendering="crispEdges"
        role="img"
        aria-label="Pixel-art climber ascending a snowy mountain"
      >

        {/* Night sky */}
        <rect
          x="-80" width="480" height="240"
          fill="#0b132b"
        />

        <rect
          x="-80" y="80" width="480" height="80"
          fill="#111e38"
        />

        <rect
          x="-80" y="160" width="480" height="80"
          fill="#182943"
        />

        {/* Stars */}
        {stars.map((star, index) => (
          <rect
            key={index}
            x={star.x}
            y={star.y}
            width={star.size}
            height={star.size}
            fill={
              index % 3 === 0
                ? "#fde68a"
                : "#94a3b8"
            }
          />
        ))}

        {/* Pixel moon */}
        <path
          d="M258 14 H272 V18 H278 V24 H282 V38
             H278 V44 H272 V48 H258 V44 H252
             V38 H248 V24 H252 V18 H258 Z"
          fill="#fde9b5"
        />

        <rect
          x="256" y="22" width="6" height="6"
          fill="#e7d3a2"
        />

        <rect
          x="268" y="34" width="6" height="6"
          fill="#e7d3a2"
        />

        {/* Distant mountains */}
        <path
          d="M0 180 H12 V160 H24 V140 H36 V120
             H48 V100 H60 V120 H72 V140 H84
             V160 H96 V180 H108 V240 H0 Z"
          fill="#24354f"
        />

        <path
          d="M212 240 V180 H224 V160 H236 V140
             H248 V120 H260 V100 H272 V120
             H284 V140 H296 V160 H308 V180
             H320 V240 Z"
          fill="#24354f"
        />

        {/* Widened mountain artwork */}
        <g transform="translate(-40 0) scale(1.25 1)">

          {/* Main mountain silhouette */}
          <path
            d="M20 240 V224 H36 V208 H48 V192
               H60 V176 H72 V160 H84 V144
               H96 V128 H108 V112 H120 V96
               H132 V80 H140 V64 H148 V48
               H156 V32 H164 V48 H172 V64
               H180 V80 H192 V96 H204 V112
               H216 V128 H228 V144 H240 V160
               H252 V176 H264 V192 H276 V208
               H288 V224 H300 V240 Z"
            fill="#64748b"
          />

          {/* Mountain shadow */}
          <path
            d="M164 48 H172 V64 H180 V80 H192
               V96 H204 V112 H216 V128 H228
               V144 H240 V160 H252 V176 H264
               V192 H276 V208 H288 V224 H300
               V240 H196 V224 H184 V208 H196
               V192 H180 V176 H192 V160 H176
               V144 H188 V128 H172 V112 H180
               V96 H164 Z"
            fill="#334155"
          />

          {/* Snowcap */}
          <path
            d="M156 32 H164 V48 H172 V64 H180
               V80 H192 V96 H180 V88 H168 V104
               H156 V88 H144 V96 H132 V80 H140
               V64 H148 V48 H156 Z"
            fill="#e2e8f0"
          />

          {/* Snowcap highlights */}
          <path
            d="M156 32 H164 V48 H156 V64 H148
               V80 H140 V64 H148 V48 H156 Z"
            fill="#ffffff"
          />

          {/* Snow shadows */}
          <path
            d="M164 64 H180 V80 H192 V96 H180
               V88 H168 V104 H156 V88 H164 Z"
            fill="#94a3b8"
          />

          {/* Snow ledges */}
          {[
            [108, 116, 28],
            [174, 122, 32],
            [92, 150, 30],
            [194, 156, 28],
            [66, 184, 36],
            [220, 190, 30],
            [48, 218, 44],
            [236, 222, 32],
          ].map(([x, y, width], index) => (
            <g key={index}>
              <rect
                x={x}
                y={y}
                width={width}
                height="4"
                fill="#cbd5e1"
              />

              <rect
                x={x + 4}
                y={y + 4}
                width={width - 8}
                height="3"
                fill="#94a3b8"
              />
            </g>
          ))}

          {/* Rock textures */}
          {Array.from({ length: 28 }, (_, i) => {
            const y = 112 + ((i * 17) % 118);
            const spread = (y - 32) * 0.53;

            const x = Math.floor(
              160 - spread +
              ((i * 43) % (spread * 2))
            );

            return (
              <rect
                key={i}
                x={x}
                y={y}
                width={i % 2 === 0 ? 6 : 3}
                height="2"
                fill={
                  i % 2 === 0
                    ? "#475569"
                    : "#94a3b8"
                }
                opacity="0.7"
              />
            );
          })}

          {/* Climbing trail */}
          {Array.from({ length: 101 }, (_, i) => {
            const point = getPosition(i);

            return (
              <rect
                key={i}
                x={point.x - 1}
                y={point.y}
                width="3"
                height="2"
                fill={
                  i <= currentScore
                    ? "#fbbf24"
                    : "#475569"
                }
                opacity={
                  i <= currentScore ? 1 : 0.65
                }
              />
            );
          })}

          {/* Base camp tent */}
          <path
            d="M100 230 V224 H104 V218 H108 V212
               H112 V218 H116 V224 H120 V230 Z"
            fill="#d97706"
          />

          <rect
            x="108" y="222" width="5" height="8"
            fill="#78350f"
          />

          {/* Summit flag */}
          <g transform="translate(156, 40) scale(0.7)">

            <rect
              x="0" y="-28" width="2" height="28"
              fill="#e2e8f0"
            />

            <path
              d="M2 -28 H20 V-24 H16 V-20 H2 Z"
              fill="#ef4444"
            />

            <rect
              x="2" y="-28" width="14" height="2"
              fill="#f87171"
            />

          </g>

          {/* Climber */}
          <PixelClimber
            x={climber.x}
            y={climber.y}
            frame={frame}
            direction={climber.direction}
          />

        </g>

      </svg>

      {/* Progress bar */}
      <div className="px-4 pt-2">

        <div className="flex gap-1">

          {Array.from({ length: 25 }, (_, index) => (
            <div
              key={index}
              className={`h-2 flex-1 ${
                currentScore >= (index + 1) * 4
                  ? "bg-amber-400"
                  : "bg-slate-800"
              }`}
            />
          ))}

        </div>

        <div className="mt-1 flex justify-between font-mono text-xs text-slate-500">
          <span>BASE CAMP</span>
          <span>SUMMIT</span>
        </div>

      </div>

      {/* Rank reveal */}
      <div className="px-4 py-2 text-center">

        <p className="text-xs uppercase tracking-widest text-amber-400">
          {finished ? "Rank unlocked" : "Ascending..."}
        </p>

        <h2 className="mt-1 text-xl font-bold">
          {finished
            ? getRank(targetScore)
            : "Climbing..."}
        </h2>

        <p className="mt-1 text-xs text-slate-400">
          {finished
            ? "Every niche has its peak."
            : "Finding your place on the mountain..."}
        </p>

      </div>

    </div>
  );
}