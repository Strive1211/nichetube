<script setup>
import {ref,computed,onMounted,onBeforeUnmount} from 'vue'
import {calculateNicheness} from '~/lib/nicheness'
definePageMeta({middleware:'auth'})
const data=ref(null),loading=ref(true),error=ref('')
const channels=computed(()=>data.value?.channels??[])
const analyzedChannels=computed(()=>channels.value.filter(c=>Number.isFinite(c.subscriberCount)&&c.subscriberCount>=0))
const unavailableCount=computed(()=>channels.value.length-analyzedChannels.value.length)
const recentChannels=computed(()=>[...channels.value].filter(c=>!Number.isNaN(Date.parse(c.subscribedAt))).sort((a,b)=>Date.parse(b.subscribedAt)-Date.parse(a.subscribedAt)).slice(0,6))
const score=computed(()=>calculateNicheness(analyzedChannels.value))
let controller
onMounted(async()=>{
  controller=new AbortController()
  try{
    const response=await fetch('/api/subscriptions',{cache:'no-store',signal:controller.signal})
    if(response.status===401)throw new Error('Your session has expired. Please reconnect YouTube.')
    if(!response.ok)throw new Error('Unable to retrieve your subscriptions.')
    data.value=await response.json()
  }catch(err){if(err.name!=='AbortError')error.value=err.message}
  finally{if(!controller.signal.aborted)loading.value=false}
})
onBeforeUnmount(()=>controller?.abort())
function reconnect(){window.location.assign('/api/auth/signin')}
async function signOut(){
  try{await $fetch('/api/auth/signout',{method:'POST'});window.location.assign('/')}
  catch{error.value='Unable to sign out. Please try again.'}
}
</script>
<template>
  <main class="min-h-screen bg-slate-950 text-white">
    <header class="border-b border-slate-800">
      <div class="mx-auto flex max-w-7xl items-center justify-between px-5 py-2">
        <Logo />
        <button @click="signOut" class="border border-slate-700 px-4 py-2 text-xs transition hover:border-red-500 hover:text-red-400">Sign out</button>
      </div>
    </header>
    <div class="mx-auto max-w-7xl px-5 py-3">
      <div v-if="loading" class="flex min-h-[65vh] flex-col items-center justify-center" role="status">
        <svg viewBox="0 0 100 100" class="h-20 w-20 motion-safe:animate-bounce" shape-rendering="crispEdges" aria-hidden="true">
          <path d="M10 90 V80 H20 V70 H30 V60 H40 V40 H45 V20 H55 V40 H60 V60 H70 V70 H80 V80 H90 V90 Z" fill="#64748b"/>
          <path d="M45 20 H55 V40 H60 V60 H50 V50 H40 V40 H45 Z" fill="#e2e8f0"/>
          <rect x="50" y="5" width="2" height="15" fill="#fff"/><rect x="52" y="5" width="12" height="7" fill="#ef4444"/>
        </svg>
        <h2 class="mt-4 text-xl font-bold">Preparing your expedition...</h2>
        <p class="mt-2 text-sm text-slate-400">Retrieving your YouTube subscriptions</p>
        <div class="mt-5 flex gap-2">
          <div v-for="i in 5" :key="i" class="h-3 w-3 motion-safe:animate-pulse bg-amber-400" :style="{animationDelay:(i-1)*150+'ms'}"/>
        </div>
      </div>
      <div v-else-if="error" class="mx-auto mt-12 max-w-lg border border-red-500/30 bg-red-500/5 p-6 text-center" role="alert">
        <h2 class="text-xl font-bold text-red-400">Expedition interrupted</h2>
        <p class="mt-3 text-slate-300">{{ error }}</p>
        <button @click="reconnect" class="mt-5 bg-amber-400 px-6 py-3 font-bold text-slate-950">Reconnect YouTube</button>
      </div>
      <template v-else-if="data">
        <section class="fade-up mb-3 flex flex-wrap items-center justify-between gap-2">
          <h1 class="text-xl font-black">Welcome, climber.</h1>
          <p class="font-mono text-[11px] uppercase tracking-widest text-amber-400">Your expedition</p>
        </section>
        <div class="grid items-start gap-4 lg:grid-cols-[0.85fr_1.15fr]">
          <div class="min-w-0 space-y-3">
            <div class="fade-up border border-slate-800 bg-slate-900 px-4 py-3">
              <div class="flex items-center justify-between gap-4">
                <div>
                  <p class="text-xs uppercase tracking-widest text-slate-400">Total subscriptions</p>
                  <p class="mt-1 text-[11px] text-slate-400">Your YouTube account</p>
                </div>
                <p class="font-mono text-4xl font-bold text-amber-400"><AnimatedNumber :value="data.totalSubscriptions??channels.length" /></p>
              </div>
            </div>
            <section class="fade-up">
              <PopularityDistribution :channels="analyzedChannels" />
              <p v-if="unavailableCount>0" class="mt-2 text-[11px] text-slate-400">{{ unavailableCount.toLocaleString() }} channels excluded because subscriber counts are unavailable.</p>
            </section>
          </div>
          <section class="fade-up min-w-0">
            <ClimbExperience v-if="score!==null" :score="score" />
            <div v-else class="flex min-h-[300px] flex-col items-center justify-center border border-slate-800 bg-slate-900 p-6 text-center">
              <h2 class="text-xl font-bold text-amber-400">Ascent unavailable</h2>
              <p class="mt-3 text-sm text-slate-400">No subscriber counts are available to calculate your score.</p>
            </div>
          </section>
        </div>
        <section class="mt-3">
          <h2 class="text-lg font-bold">Your recent subscriptions</h2>
          <p v-if="recentChannels.length===0" class="mt-2 text-sm text-slate-400">No subscriptions found.</p>
          <div class="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
            <a v-for="(channel,i) in recentChannels" :key="channel.channelId??i"
              :href="'https://www.youtube.com/channel/'+channel.channelId" target="_blank" rel="noopener noreferrer"
              class="fade-up min-w-0 border border-slate-800 bg-slate-900 p-2 text-center transition hover:border-amber-400/60"
              :style="{animationDelay:i*100+'ms'}">
              <img v-if="channel.thumbnail" :src="channel.thumbnail" alt="" class="mx-auto h-9 w-9 rounded-full object-cover"/>
              <h3 class="mt-2 truncate text-xs font-bold" :title="channel.title">{{ channel.title }}</h3>
              <div class="mt-1 space-y-1 text-[11px] text-slate-400">
                <p>{{ channel.subscriberCount==null?'Unavailable':channel.subscriberCount.toLocaleString() }} subscribers</p>
                <p>{{ channel.viewCount==null?'Unavailable':channel.viewCount.toLocaleString() }} views</p>
                <p v-if="channel.subscribedAt">{{ new Date(channel.subscribedAt).toLocaleDateString() }}</p>
              </div>
            </a>
          </div>
        </section>
      </template>
    </div>
    <footer class="mt-2 border-t border-slate-800 px-5 py-2 text-center text-[11px] text-slate-400">NicheTube | Independent project. Not affiliated with YouTube.</footer>
  </main>
</template>
