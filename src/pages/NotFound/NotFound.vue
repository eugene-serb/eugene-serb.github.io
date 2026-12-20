<script setup lang="ts">
import { NotFoundBanner } from './ui/NotFoundBanner';
</script>

<template>
  <div :class="$style.page">
    <h1 class="visually-hidden">{{ $t('pages.NotFound.H1') }}</h1>
    <NotFoundBanner />
  </div>
</template>

<style module lang="scss">
.page {
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 32px;
  margin-top: 32px;
}
</style>
