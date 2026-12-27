<script setup>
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


import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
const props=defineProps({score:{type:Number,required:true}})
const emit=defineEmits(['complete'])
const currentScore=ref(0), frame=ref(0), finished=ref(false)
const targetScore=computed(()=>Math.max(0,Math.min(100,Number(props.score)||0)))
const climber=computed(()=>getPosition(currentScore.value))
let animation=0, mounted=false
const duration=5000
function start(){
  cancelAnimationFrame(animation)
  currentScore.value=0;frame.value=0;finished.value=false
  let startTime=null
  function animate(timestamp){
    if(startTime===null)startTime=timestamp
    const elapsed=timestamp-startTime
    const progress=Math.min(elapsed/duration,1)
    const eased=1-Math.pow(1-progress,2)
    currentScore.value=targetScore.value*eased
    frame.value=Math.floor(elapsed/150)%2
    if(progress<1)animation=requestAnimationFrame(animate)
    else{currentScore.value=targetScore.value;frame.value=0;finished.value=true;emit('complete')}
  }
  animation=requestAnimationFrame(animate)
}
onMounted(()=>{mounted=true;start()})
watch(targetScore,()=>{if(mounted)start()})
onBeforeUnmount(()=>{mounted=false;cancelAnimationFrame(animation)})
const stars=Array.from({length:45},(_,i)=>({x:(i*73+17)%480-80,y:(i*31+11)%110,size:i%5===0?2:1}))
const ledges=[[108,116,28],[174,122,32],[92,150,30],[194,156,28],[66,184,36],[220,190,30],[48,218,44],[236,222,32]]
const rocks=Array.from({length:28},(_,i)=>{const y=112+((i*17)%118),spread=(y-32)*0.53;return{x:Math.floor(160-spread+((i*43)%(spread*2))),y}})
const trailPoints=Array.from({length:101},(_,i)=>getPosition(i))

</script>

<template>
    <div class="overflow-hidden border border-slate-800 bg-slate-950">

      <!-- Score HUD -->
      <div class="flex items-center justify-between border-b border-slate-800 px-4 py-2">

        <div>
          <p class="text-xs uppercase tracking-widest text-slate-400">
            Nicheness score
          </p>

          <p class="mt-1 font-mono text-3xl font-bold text-amber-400">
            {{ currentScore.toFixed(1) }}

            <span class="text-lg text-slate-500">
              /100
            </span>
          </p>
        </div>

        <div class="text-right">
          <p class="text-xs uppercase tracking-widest text-slate-400">
            Altitude
          </p>

          <p class="mt-1 font-mono text-3xl font-bold">
            {{ Math.round(currentScore * 100).toLocaleString() }} m
          </p>
        </div>

      </div>

      <!-- Pixel-art landscape -->
      <svg
        viewBox="-80 0 480 240"
        class="block h-[clamp(220px,36vh,320px)] w-full"
        style="background: linear-gradient(to bottom, #0b132b 0% 33.333%, #111e38 33.333% 66.666%, #182943 66.666% 100%)"
        shape-rendering="crispEdges"
        role="img"
        aria-label="Pixel-art climber ascending a snowy mountain"
      >

        <!-- Night sky -->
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

        <rect v-for="(star,index) in stars" :key="index" :x="star.x" :y="star.y"
    :width="star.size" :height="star.size" :fill="index%3===0?'#fde68a':'#94a3b8'" />
<!-- Pixel moon -->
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

        <!-- Distant mountains -->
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

        <!-- Widened mountain artwork -->
        <g transform="translate(-40 0) scale(1.25 1)">

          <!-- Main mountain silhouette -->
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

          <!-- Mountain shadow -->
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

          <!-- Snowcap -->
          <path
            d="M156 32 H164 V48 H172 V64 H180
               V80 H192 V96 H180 V88 H168 V104
               H156 V88 H144 V96 H132 V80 H140
               V64 H148 V48 H156 Z"
            fill="#e2e8f0"
          />

          <!-- Snowcap highlights -->
          <path
            d="M156 32 H164 V48 H156 V64 H148
               V80 H140 V64 H148 V48 H156 Z"
            fill="#ffffff"
          />

          <!-- Snow shadows -->
          <path
            d="M164 64 H180 V80 H192 V96 H180
               V88 H168 V104 H156 V88 H164 Z"
            fill="#94a3b8"
          />

          <g v-for="([x,y,w],i) in ledges" :key="i">
   <rect :x="x" :y="y" :width="w" height="4" fill="#cbd5e1" />
   <rect :x="x+4" :y="y+4" :width="w-8" height="3" fill="#94a3b8" />
 </g>
<rect v-for="(rock,i) in rocks" :key="i" :x="rock.x" :y="rock.y"
  :width="i%2===0?6:3" height="2" :fill="i%2===0?'#475569':'#94a3b8'" opacity="0.7" />
<rect v-for="(point,i) in trailPoints" :key="i" :x="point.x-1" :y="point.y"
  width="3" height="2" :fill="i<=currentScore?'#fbbf24':'#475569'" :opacity="i<=currentScore?1:0.65" />
<!-- Base camp tent -->
          <path
            d="M100 230 V224 H104 V218 H108 V212
               H112 V218 H116 V224 H120 V230 Z"
            fill="#d97706"
          />

          <rect
            x="108" y="222" width="5" height="8"
            fill="#78350f"
          />

          <!-- Summit flag -->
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

          <!-- Climber -->
          <PixelClimber
            :x="climber.x"
            :y="climber.y"
            :frame="frame"
            :direction="climber.direction"
          />

        </g>

      </svg>

      <!-- Progress bar -->
      <div class="px-4 pt-2">

        <div class="flex gap-1">

          <div v-for="index in 25" :key="index" class="h-2 flex-1"
          :class="currentScore>=index*4?'bg-amber-400':'bg-slate-800'" />

        </div>

        <div class="mt-1 flex justify-between font-mono text-xs text-slate-500">
          <span>BASE CAMP</span>
          <span>SUMMIT</span>
        </div>

      </div>

      <!-- Rank reveal -->
      <div class="px-4 py-2 text-center">

        <p class="text-xs uppercase tracking-widest text-amber-400">
          {{ finished ? "Rank unlocked" : "Ascending..." }}
        </p>

        <h2 class="mt-1 text-xl font-bold">
          {{ finished ? getRank(targetScore) : "Climbing..." }}
        </h2>

        <p class="mt-1 text-xs text-slate-400">
          {{ finished ? "Every niche has its peak." : "Finding your place on the mountain..." }}
        </p>

      </div>

    </div>
</template>
