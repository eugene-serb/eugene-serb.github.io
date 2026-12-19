<script setup lang="ts">
import { RouterLink } from 'vue-router';

import { ROUTES } from '@/shared/configs';
</script>

<template>
  <div :class="$style.page">
    <h1 class="visually-hidden">Eugene Serb — 404</h1>

    <div :class="$style.banner">
      <h2 :class="$style.banner__title">404</h2>
      <p>
        <span>{{ $t('widgets.NotFoundBanner.text') }}</span>
        <RouterLink :to="ROUTES.homepage.path" target="_self">{{
          $t('widgets.NotFoundBanner.link')
        }}</RouterLink>
      </p>
    </div>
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

.banner {
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  gap: 8px;

  &__title {
    font-size: var(--h1-size);
  }
}
</style>
