<template>
  <div
    class="w-full overflow-hidden leading-none pointer-events-none select-none"
    :class="flip ? 'rotate-180' : ''"
    aria-hidden="true"
  >
    <svg
      v-if="variant === 'scallop'"
      viewBox="0 0 1200 44"
      preserveAspectRatio="none"
      class="w-full h-6 sm:h-8 block"
    >
      <path
        :fill="color"
        d="M0,44 L0,22 Q37.5,0 75,22 T150,22 T225,22 T300,22 T375,22 T450,22 T525,22 T600,22 T675,22 T750,22 T825,22 T900,22 T975,22 T1050,22 T1125,22 T1200,22 L1200,44 Z"
      />
    </svg>

    <svg
      v-else
      viewBox="0 0 1200 56"
      preserveAspectRatio="none"
      class="w-full h-7 sm:h-10 block"
    >
      <path
        :fill="color"
        d="M0,28 C200,60 400,-4 600,28 C800,60 1000,-4 1200,28 L1200,56 L0,56 Z"
      />
    </svg>
  </div>
</template>

<script>
export default {
  name: 'WaveDivider',
  props: {
    variant: {
      type: String,
      default: 'wave'
    },
    color: {
      type: String,
      default: 'rgba(244, 200, 206, 0.85)'
    },
    flip: {
      type: Boolean,
      default: false
    }
  }
}
</script>
