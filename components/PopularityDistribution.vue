<script setup>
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


import {computed} from 'vue'
const props=defineProps({channels:{type:Array,default:()=>[]}})
const valid=computed(()=>props.channels.filter(c=>Number.isFinite(c.subscriberCount)&&c.subscriberCount>=0))
const total=computed(()=>valid.value.length)
const distribution=computed(()=>categories.map(c=>{
  const count=valid.value.filter(ch=>ch.subscriberCount>=c.min&&ch.subscriberCount<c.max).length
  return {...c,count,percentage:total.value?count/total.value*100:0}
}))

</script>

<template>
<section class="border border-slate-800 bg-slate-900 p-4">
  <h2 class="text-lg font-bold">Channel popularity</h2>
  <p class="mt-1 text-xs text-slate-400">Breakdown of analyzed channels</p>
  <div class="mt-4 space-y-3">
    <div v-for="(category,index) in distribution" :key="category.name">
      <div class="mb-1 flex items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-2">
          <div class="h-2.5 w-2.5" :style="{backgroundColor:category.color}"/>
          <span class="text-xs font-bold">{{ category.name }}</span>
          <span class="text-[11px] text-slate-400">{{ category.range }}</span>
        </div>
        <span class="shrink-0 text-xs text-slate-300">{{ category.count }} | {{ category.percentage.toFixed(1) }}%</span>
      </div>
      <div class="h-2.5 w-full bg-slate-800">
        <div class="popularity-bar h-full" :style="{width:category.percentage+'%',backgroundColor:category.color,animationDelay:index*100+'ms'}" />
      </div>
    </div>
  </div>
  <div class="mt-4 border-t border-slate-700 pt-3 text-xs text-slate-400">Channels analyzed: {{ total.toLocaleString() }}</div>
</section>
</template>
<style scoped>
@keyframes growBar{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.popularity-bar{transform-origin:left;animation:growBar 1.2s ease-out both;transition:width .25s}
@media(prefers-reduced-motion:reduce){.popularity-bar{animation:none;transition:none}}
</style>
