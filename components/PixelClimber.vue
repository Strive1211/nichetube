<script setup>
defineProps({x:Number,y:Number,frame:Number,direction:Number})
</script>

<template>
    <g :transform="`translate(${x}, ${y})`">
      <g :transform="`scale(${direction * 0.85}, 0.85)`">

        <!-- Shadow -->
        <rect
          x="-6" y="0" width="12" height="2"
          fill="#0f172a" opacity="0.6"
        />

        <!-- Backpack -->
        <rect
          x="-6" y="-15" width="5" height="9"
          fill="#78350f"
        />
        <rect
          x="-6" y="-14" width="2" height="7"
          fill="#d97706"
        />

        <!-- Jacket -->
        <rect
          x="-3" y="-16" width="8" height="10"
          fill="#dc2626"
        />
        <rect
          x="-3" y="-16" width="3" height="8"
          fill="#ef4444"
        />

        <!-- Face -->
        <rect
          x="-2" y="-22" width="6" height="6"
          fill="#f5c99b"
        />

        <!-- Winter hat -->
        <rect
          x="-3" y="-24" width="8" height="4"
          fill="#fbbf24"
        />
        <rect
          x="-1" y="-26" width="4" height="2"
          fill="#fde68a"
        />

        <!-- Eye -->
        <rect
          x="3" y="-20" width="1" height="1"
          fill="#111827"
        />

        <!-- Arm -->
        <rect
          x="4" y="-14" width="3" height="6"
          fill="#b91c1c"
        />
        <rect
          x="5" y="-9" width="3" height="2"
          fill="#f5c99b"
        />

        <!-- Walking legs -->
        <rect
          :x="frame ? -4 : -2" y="-6"
          width="3" height="5" fill="#1e293b"
        />

        <rect
          :x="frame ? 3 : 1" y="-6"
          width="3" height="5" fill="#334155"
        />

        <!-- Boots -->
        <rect
          :x="frame ? -5 : -3" y="-2"
          width="5" height="2" fill="#111827"
        />

        <rect
          :x="frame ? 2 : 0" y="-2"
          width="5" height="2" fill="#111827"
        />

      </g>
    </g>
</template>
