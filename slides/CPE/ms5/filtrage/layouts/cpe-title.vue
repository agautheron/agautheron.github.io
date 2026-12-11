<template>
  <div class="slidev-layout cpe-title">
    <img class="ct-bg" :src="`cpe/cover_bg.jpg`" alt="">
    <div class="ct-box"></div>
    <img class="ct-logo" :src="`cpe/cover_logo.jpg`" alt="CPE Lyon">
    <img class="ct-univ" :src="`cpe/cover_univ.png`" alt="Université de Lyon">
    <slot />
  </div>
</template>
