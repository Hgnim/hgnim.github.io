<script setup lang="ts">
import {useTitle} from "@vueuse/core";

useTitle('未找到页面');
</script>

<template>
<div id="code404-main" class="d-flex align-items-center justify-content-center">
  <div>
    <strong id="main-text">未找到指定页面</strong>
  </div>
</div>
</template>

<style scoped lang="scss">
#code404-main{
  height: 100vh;
}

@keyframes rotating {
  0%{
    transform: rotate(0deg);
  }
  50%{
    transform: rotate(0deg);
  }
  60%{
    transform: rotate(-25deg);
  }
  100%{
    transform: rotate(360deg);
  }
}
#main-text{
  display: block;
  animation: rotating 2s infinite;
  font-size: 2rem;
}
</style>