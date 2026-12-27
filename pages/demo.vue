<script setup>
import { ref,computed } from 'vue'
import { demoProfiles } from '~/lib/demoData'
import { calculateNicheness } from '~/lib/nicheness'
const selectedProfile=ref('balanced'),animationKey=ref(0)
const channels=computed(()=>demoProfiles[selectedProfile.value].channels)
const score=computed(()=>calculateNicheness(channels.value))
function choose(key){selectedProfile.value=key;animationKey.value++}
</script>
<template>
  <main class="min-h-screen bg-slate-950 text-white">
    <header class="border-b border-slate-800">
      <div class="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <Logo />
        <NuxtLink to="/" class="border border-slate-700 px-4 py-2 text-xs hover:border-amber-400 hover:text-amber-400">Back to home</NuxtLink>
      </div>
    </header>
    <div class="mx-auto max-w-7xl px-5 py-4">
      <section class="mb-4">
        <p class="font-mono text-xs uppercase tracking-widest text-amber-400">Demo mode</p>
        <h1 class="mt-1 text-2xl font-black">Find your peak.</h1>
      </section>
      <div class="mb-4 grid gap-2 sm:grid-cols-3">
        <button v-for="(profile,key) in demoProfiles" :key="key" @click="choose(key)"
          :aria-pressed="selectedProfile===key"
          class="border p-3 text-left transition"
          :class="selectedProfile===key?'border-amber-400 bg-amber-400/10':'border-slate-800 bg-slate-900 hover:border-slate-600'">
          <p class="text-sm font-bold" :class="selectedProfile===key?'text-amber-400':'text-white'">{{ profile.name }}</p>
          <p class="mt-1 text-xs text-slate-400">{{ profile.description }}</p>
        </button>
      </div>
      <div class="grid items-start gap-4 lg:grid-cols-[0.85fr_1.15fr]">
        <div class="min-w-0 space-y-3">
          <div class="flex items-center justify-between border border-slate-800 bg-slate-900 px-4 py-3">
            <p class="text-xs uppercase tracking-widest text-slate-400">Total subscriptions</p>
            <p class="font-mono text-4xl font-bold text-amber-400">{{ channels.length }}</p>
          </div>
          <PopularityDistribution :channels="channels" />
        </div>
        <ClimbExperience v-if="score!==null" :key="animationKey" :score="score" />
      </div>
      <section class="mt-4">
        <h2 class="text-lg font-bold">Sample subscriptions</h2>
        <div class="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          <div v-for="(channel,i) in channels.slice(0,6)" :key="channel.title" class="min-w-0 border border-slate-800 bg-slate-900 p-3 text-center">
            <div class="mx-auto flex h-9 w-9 items-center justify-center border border-amber-400/30 bg-amber-400/10 font-mono text-sm font-bold text-amber-400">{{ String(i+1).padStart(2,'0') }}</div>
            <p class="mt-2 truncate text-xs font-bold">{{ channel.title }}</p>
            <p class="mt-1 text-[11px] text-slate-400">{{ channel.subscriberCount.toLocaleString() }} subscribers</p>
          </div>
        </div>
      </section>
    </div>
    <footer class="mt-2 border-t border-slate-800 px-5 py-2 text-center text-[11px] text-slate-400">NicheTube | Independent project. Not affiliated with YouTube.</footer>
  </main>
</template>
