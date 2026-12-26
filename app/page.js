"use client";

import Link from "next/link";
import { signIn } from "next-auth/react";
import Logo from "@/components/Logo";

function PixelLandscape() {
  return (
    <svg
      viewBox="0 0 320 320"
      className="h-full w-full"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Stars */}
      {Array.from({ length: 65 }, (_, i) => (
        <rect
          key={i}
          x={(i * 73 + 17) % 320}
          y={(i * 31 + 11) % 220}
          width={i % 5 === 0 ? 2 : 1}
          height={i % 5 === 0 ? 2 : 1}
          fill={i % 3 === 0 ? "#fde68a" : "#64748b"}
        />
      ))}

      {/* Moon */}
      <path
        d="M248 24 H268 V28 H276 V36 H280
           V56 H276 V64 H268 V68 H248
           V64 H240 V56 H236 V36 H240
           V28 H248 Z"
        fill="#fde9b5"
      />

      <rect x="246" y="36" width="8"
        height="8" fill="#e7d3a2" />

      <rect x="264" y="50" width="6"
        height="6" fill="#e7d3a2" />

      {/* Distant mountains */}
      <path
        d="M0 320 V240 H12 V220 H24 V200
           H36 V180 H48 V160 H60 V180
           H72 V200 H84 V220 H96 V240
           H108 V320 Z"
        fill="#17263e"
      />

      <path
        d="M212 320 V240 H224 V220 H236
           V200 H248 V180 H260 V160 H272
           V180 H284 V200 H296 V220 H308
           V240 H320 V320 Z"
        fill="#17263e"
      />

      {/* Main mountain */}
      <path
        d="M12 320 V304 H28 V288 H40 V272
           H52 V256 H64 V240 H76 V224
           H88 V208 H100 V192 H112 V176
           H124 V160 H136 V144 H144 V128
           H152 V112 H160 V96 H168 V112
           H176 V128 H184 V144 H196 V160
           H208 V176 H220 V192 H232 V208
           H244 V224 H256 V240 H268 V256
           H280 V272 H292 V288 H304 V304
           H316 V320 Z"
        fill="#64748b"
      />

      {/* Mountain shadow */}
      <path
        d="M168 112 H176 V128 H184 V144
           H196 V160 H208 V176 H220 V192
           H232 V208 H244 V224 H256 V240
           H268 V256 H280 V272 H292 V288
           H304 V304 H316 V320 H192 V304
           H180 V288 H192 V272 H176 V256
           H188 V240 H172 V224 H184 V208
           H168 V192 H180 V176 H164 V160
           H168 Z"
        fill="#334155"
      />

      {/* Snowcap */}
      <path
        d="M160 96 H168 V112 H176 V128
           H184 V144 H196 V160 H184 V152
           H172 V168 H160 V152 H148 V160
           H136 V144 H144 V128 H152 V112
           H160 Z"
        fill="#e2e8f0"
      />

      <path
        d="M160 96 H168 V112 H160 V128
           H152 V144 H144 V128 H152 V112
           H160 Z"
        fill="#ffffff"
      />

      {/* Snow ledges */}
      {[
        [108, 180, 28],
        [174, 186, 32],
        [92, 214, 30],
        [194, 220, 28],
        [66, 248, 36],
        [220, 254, 30],
        [48, 282, 44],
        [236, 286, 32],
      ].map(([x, y, width], i) => (
        <g key={i}>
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

      {/* Rock texture */}
      {Array.from({ length: 35 }, (_, i) => {
        const y = 176 + ((i * 17) % 140);
        const spread = (y - 96) * 0.55;

        const x = Math.floor(
          164 - spread + ((i * 43) % (spread * 2))
        );

        return (
          <rect
            key={i}
            x={x}
            y={y}
            width={i % 2 === 0 ? 5 : 3}
            height="2"
            fill="#94a3b8"
            opacity="0.4"
          />
        );
      })}

      {/* Golden trail */}
      <polyline
        points="156,310 190,282 130,254
                180,226 124,198 170,170
                148,142 170,122 164,100"
        fill="none"
        stroke="#fbbf24"
        strokeWidth="2"
        strokeDasharray="3 2"
      />

      {/* Summit flag */}
      <rect
        x="164"
        y="76"
        width="2"
        height="24"
        fill="#e2e8f0"
      />

      <path
        d="M166 76 H184 V80 H180 V84 H166 Z"
        fill="#ef4444"
      />

      {/* Climber */}
      <g transform="translate(180,226)">
        <rect x="-6" y="-15" width="5"
          height="9" fill="#92400e" />

        <rect x="-3" y="-16" width="8"
          height="10" fill="#dc2626" />

        <rect x="-3" y="-16" width="3"
          height="8" fill="#ef4444" />

        <rect x="-2" y="-22" width="6"
          height="6" fill="#f5c99b" />

        <rect x="-3" y="-24" width="8"
          height="4" fill="#fbbf24" />

        <rect x="-1" y="-26" width="4"
          height="2" fill="#fde68a" />

        <rect x="3" y="-20" width="1"
          height="1" fill="#111827" />

        <rect x="-3" y="-6" width="3"
          height="5" fill="#1e293b" />

        <rect x="2" y="-6" width="3"
          height="5" fill="#334155" />

        <rect x="-4" y="-2" width="5"
          height="2" fill="#111827" />

        <rect x="2" y="-2" width="5"
          height="2" fill="#111827" />
      </g>

    </svg>
  );
}

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col overflow-hidden bg-slate-950 text-white">

      {/* Navigation */}
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-5 md:px-10">

        <Logo />

        <Link
          href="/demo"
          className="border border-slate-700 px-4 py-2 text-sm font-medium transition hover:border-amber-400 hover:text-amber-400"
        >
          Explore demo
        </Link>

      </header>

      {/* Hero */}
      <section className="mx-auto grid w-full max-w-7xl flex-1 items-center gap-6 px-6 py-8 md:px-10 lg:grid-cols-2">

        {/* Left: text and buttons */}
        <div className="relative z-10">

          <div className="mb-6 flex items-center gap-3">
            <div className="h-1 w-6 bg-amber-400" />

            <p className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-amber-400">
              The Niche Ascent
            </p>
          </div>

          <h1 className="text-5xl font-black leading-[1.1] tracking-tight sm:text-6xl xl:text-7xl">
            How <span className="text-amber-400">peak</span>
            <br />
            is your feed?
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-slate-300">
            The deeper your niche, the higher your peak.
          </p>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
            Explore your YouTube subscriptions and discover
            the NicheTube climbing experience.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">

            <button
              onClick={() =>
                signIn("google", {
                  callbackUrl: "/dashboard",
                })
              }
              className="border-b-4 border-amber-700 bg-amber-400 px-7 py-4 font-bold text-slate-950 transition hover:bg-amber-300"
            >
              Connect YouTube
            </button>

            <Link
              href="/demo"
              className="border border-slate-600 px-7 py-4 font-semibold text-white transition hover:border-amber-400 hover:text-amber-400"
            >
              Explore demo
            </Link>

          </div>

        </div>

        {/* Right: pixel-art mountain */}
        <div className="relative mx-auto w-full max-w-[560px]">

          <PixelLandscape />

          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950 to-transparent" />

        </div>

      </section>

      {/* Footer */}
      <footer className="px-6 py-4 text-center text-xs text-slate-500">
        NicheTube | Independent project. Not affiliated with YouTube.
      </footer>

    </main>
  );
}