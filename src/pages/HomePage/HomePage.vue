<script setup lang="ts">
import { type UseHeadInput } from '@unhead/vue';
import { ref } from 'vue';

import { HeroBlock } from '@/pages/HomePage/ui/HeroBlock';
import { LinkButtons } from '@/pages/HomePage/ui/LinkButtons';
import { usePageMeta } from '@/shared/composables';
import { Locale } from '@/shared/stores';

import { metaEn, metaRu } from './constants';

const META_BY_LANGUAGE = ref<Record<Locale, UseHeadInput>>({
  [Locale.EN]: metaEn,
  [Locale.RU]: metaRu,
});

usePageMeta(META_BY_LANGUAGE);
</script>

<template>
  <main :class="$style.page">
    <h1 class="visually-hidden">{{ $t('pages.HomePage.H1') }}</h1>

    <div :class="$style.wrapper">
      <HeroBlock />
      <LinkButtons />
    </div>
  </main>
</template>

<style module lang="scss">
.page {
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  gap: 32px;
}

.wrapper {
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 32px;
}
</style>
