<script setup>
import {ref,onMounted,onBeforeUnmount,watch} from 'vue'
const props=defineProps({value:{type:Number,default:0}})
const number=ref(0)
let animation=0,mounted=false
function start(){
  cancelAnimationFrame(animation)
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){number.value=props.value;return}
  let first=null
  function tick(t){
    if(first===null)first=t
    const p=Math.min((t-first)/1500,1)
    number.value=Math.round(props.value*(1-Math.pow(1-p,3)))
    if(p<1)animation=requestAnimationFrame(tick)
  }
  animation=requestAnimationFrame(tick)
}
onMounted(()=>{mounted=true;start()})
watch(()=>props.value,()=>{if(mounted)start()})
onBeforeUnmount(()=>{mounted=false;cancelAnimationFrame(animation)})
</script>

<template>
<span>{{ number.toLocaleString() }}</span>
</template>
