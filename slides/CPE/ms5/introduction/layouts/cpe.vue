<template>
  <div class="slidev-layout cpe">
    <img class="cpe-banner" :src="`cpe/banner.png`" alt="">
    <img class="cpe-logo" :src="`cpe/logo.png`" alt="CPE Lyon">
    <div class="cpe-num">{{ $slidev.nav.currentPage }}</div>
    <div class="cpe-flow"><slot /></div>
  </div>
</template>
