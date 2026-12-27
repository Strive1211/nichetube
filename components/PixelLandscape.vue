<script setup>
const ledges = [[108,180,28],[174,186,32],[92,214,30],[194,220,28],[66,248,36],[220,254,30],[48,282,44],[236,286,32]]
const rocks = Array.from({length:35},(_,i)=>{
  const y=176+((i*17)%140), spread=(y-96)*0.55
  return {x:Math.floor(164-spread+((i*43)%(spread*2))),y}
})
</script>

<template>
    <svg
      viewBox="0 0 320 320"
      class="h-full w-full"
      shape-rendering="crispEdges"
      aria-hidden="true"
    >
      <rect v-for="i in 65" :key="i"
  :x="((i-1)*73+17)%320" :y="((i-1)*31+11)%220"
  :width="(i-1)%5===0?2:1" :height="(i-1)%5===0?2:1"
  :fill="(i-1)%3===0?'#fde68a':'#64748b'" />
<!-- Moon -->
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

      <!-- Distant mountains -->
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

      <!-- Main mountain -->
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

      <!-- Mountain shadow -->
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

      <!-- Snowcap -->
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

      <g v-for="([x,y,w],i) in ledges" :key="i">
   <rect :x="x" :y="y" :width="w" height="4" fill="#cbd5e1" />
   <rect :x="x+4" :y="y+4" :width="w-8" height="3" fill="#94a3b8" />
 </g>
<rect v-for="(rock,i) in rocks" :key="i" :x="rock.x" :y="rock.y"
  :width="i%2===0?5:3" height="2" fill="#94a3b8" opacity="0.4" />
<!-- Golden trail -->
      <polyline
        points="156,310 190,282 130,254
                180,226 124,198 170,170
                148,142 170,122 164,100"
        fill="none"
        stroke="#fbbf24"
        stroke-width="2"
        stroke-dasharray="3 2"
      />

      <!-- Summit flag -->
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

      <!-- Climber -->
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
</template>
