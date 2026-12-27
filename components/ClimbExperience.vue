<script setup>
import { ref, onBeforeUnmount } from 'vue'
const props=defineProps({score:{type:Number,required:true}})
const started=ref(false),finished=ref(false),muted=ref(false),run=ref(0)
let audio=null, timers=[], climbing=null, running=false, startTime=0, disposed=false
function clearTimers(){
  timers.forEach(id=>{clearTimeout(id);clearInterval(id)})
  timers=[]
  climbing=null
}
function playTone(frequency,duration=0.1,volume=0.035,type='triangle'){
  if(!audio||audio.state!=='running'||muted.value||disposed)return
  const oscillator=audio.createOscillator(),gain=audio.createGain()
  oscillator.type=type;oscillator.frequency.value=frequency
  const now=audio.currentTime
  gain.gain.setValueAtTime(0.001,now)
  gain.gain.exponentialRampToValueAtTime(volume,now+0.015)
  gain.gain.exponentialRampToValueAtTime(0.001,now+duration)
  oscillator.connect(gain);gain.connect(audio.destination)
  oscillator.start(now);oscillator.stop(now+duration)
  oscillator.onended=()=>{oscillator.disconnect();gain.disconnect()}
}
function playMelody(notes,spacing,duration){
  notes.forEach((frequency,index)=>timers.push(setTimeout(()=>playTone(frequency,duration,0.04),index*spacing)))
}
const clampScore=()=>Math.max(0,Math.min(100,props.score))
function playClimbSound(){
  const progress=Math.min((performance.now()-startTime)/5000,1)
  const altitude=(1-Math.pow(1-progress,2))*clampScore()/100
  const frequency=220*Math.pow(4,altitude)
  const note=220*Math.pow(2,Math.round(12*Math.log2(frequency/220))/12)
  playTone(note,0.13,0.035)
  playTone(note*2,0.06,0.008,'square')
}
async function startClimb(){
  if(running||disposed)return
  running=true;clearTimers()
  try{
    const AudioContext=window.AudioContext||window.webkitAudioContext
    if(AudioContext){audio ||= new AudioContext();await audio.resume()}
  }catch{}
  if(disposed)return
  finished.value=false;started.value=true;run.value++
  startTime=performance.now()
  playMelody([262,330,392],80,0.12)
  climbing=setInterval(playClimbSound,180);timers.push(climbing)
}
function completeClimb(){
  if(!running||disposed)return
  clearTimers();running=false;finished.value=true
  const finalNote=220*Math.pow(4,clampScore()/100)
  playMelody([finalNote,finalNote*1.25,finalNote*1.5,finalNote*2],130,0.3)
}
function toggleSound(){
  muted.value=!muted.value
  if(audio){
    if(muted.value)audio.suspend().catch(()=>{})
    else audio.resume().catch(()=>{})
  }
}
onBeforeUnmount(()=>{disposed=true;clearTimers();audio?.close().catch(()=>{});audio=null})

</script>

<template>
    <div>

      <!-- Sound control -->
      <div class="mb-2 flex justify-end">
        <button
          @click="toggleSound"
          class="border border-slate-700 px-3 py-1 font-mono text-xs text-slate-400 transition hover:border-amber-400 hover:text-amber-400"
        >
          {{ muted ? "Sound off" : "Sound on" }}
        </button>
      </div>

      <!-- Before starting -->
      <div v-if="!started" class="flex min-h-[260px] flex-col items-center justify-center border border-slate-800 bg-slate-900 px-4 py-5 text-center">

          <svg
            viewBox="0 0 100 100"
            class="mb-3 h-16 w-16"
            shape-rendering="crispEdges"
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

          <p class="font-mono text-xs uppercase tracking-[0.3em] text-amber-400">
            Ready for ascent
          </p>

          <h2 class="mt-2 text-xl font-black">
            How high can you climb?
          </h2>

          <p class="mt-2 text-sm text-slate-400">
            Your peak awaits.
          </p>

          <button
            @click="startClimb"
            class="mt-4 border-b-4 border-amber-700 bg-amber-400 px-8 py-3 text-base font-bold text-slate-950 transition hover:bg-amber-300 active:translate-y-1"
          >
            Start climb ↑
          </button>

        </div>

      <!-- Mountain animation -->
      <div v-else>

          <PeakMountain
            :key="run"
            :score="score" @complete="completeClimb"
          />

          <button v-if="finished"
              @click="startClimb"
              class="mt-2 w-full border border-slate-700 py-2 text-sm font-semibold transition hover:border-amber-400 hover:text-amber-400"
            >
              ↻ Replay ascent
            </button>

        </div>

    </div>
</template>
