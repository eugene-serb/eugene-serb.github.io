<script setup lang="ts">
import { useHeadSafe } from '@unhead/vue';
import { RouterView } from 'vue-router';

import { personSchema } from '@/shared/assets/schema';
import { useLayouts } from '@/shared/composables';

import { layouts } from './layouts/configs/layouts';

const { layout } = useLayouts(layouts);

useHeadSafe({
  script: [
    {
      type: 'application/ld+json',
      textContent: JSON.stringify(personSchema),
    },
  ],
});
</script>

<template>
  <div :class="$style.root">
    <Component :is="layout">
      <RouterView />
    </Component>
  </div>
</template>

<style lang="scss">
@use '@/shared/assets/styles/index.scss' as *;
</style>

<style module lang="scss">
.root {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-items: normal;
}
</style>
