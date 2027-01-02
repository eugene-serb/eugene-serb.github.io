<script setup lang="ts">
import { type UseHeadInput } from '@unhead/vue';
import { ref } from 'vue';

import { usePageMeta } from '@/shared/composables';
import { Locale } from '@/shared/stores';

import { metaEn, metaRu } from './constants';
import { NotFoundBanner } from './ui/NotFoundBanner';

const META_BY_LANGUAGE = ref<Record<Locale, UseHeadInput>>({
  [Locale.EN]: metaEn,
  [Locale.RU]: metaRu,
});

usePageMeta(META_BY_LANGUAGE);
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
