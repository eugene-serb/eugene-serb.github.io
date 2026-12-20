<script setup lang="ts">
import { RouterLink } from 'vue-router';

import { ROUTES } from '@/shared/configs';
</script>

<template>
  <div :class="$style.banner">
    <h2 :class="$style.banner__title">404</h2>
    <p>
      <span>{{ $t('pages.NotFound.NotFoundBanner.text') }}</span>
      <RouterLink :to="ROUTES.homepage.path" target="_self">{{
        $t('pages.NotFound.NotFoundBanner.link')
      }}</RouterLink>
    </p>
  </div>
</template>

<style module lang="scss">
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
