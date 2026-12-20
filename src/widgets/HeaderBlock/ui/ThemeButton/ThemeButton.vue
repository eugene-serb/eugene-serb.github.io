<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { computed, onMounted } from 'vue';

import DarkModeIcon from '@/shared/assets/icons/dark-mode.svg';
import DarkModeAutoIcon from '@/shared/assets/icons/dark-mode-auto.svg';
import LightModeIcon from '@/shared/assets/icons/light-mode.svg';
import LightModeAutoIcon from '@/shared/assets/icons/light-mode-auto.svg';
import { Theme, useThemeStore } from '@/shared/stores';
import { IconButton } from '@/shared/ui/IconButton';

const themeStore = useThemeStore();
const { preferredTheme, currentTheme } = storeToRefs(themeStore);

const themeIcon = computed(() => {
  if (currentTheme.value === Theme.SYSTEM) {
    if (preferredTheme.value === Theme.LIGHT) {
      return LightModeAutoIcon;
    } else {
      return DarkModeAutoIcon;
    }
  } else if (currentTheme.value === Theme.LIGHT) {
    return LightModeIcon;
  } else if (currentTheme.value === Theme.DARK) {
    return DarkModeIcon;
  } else {
    return LightModeIcon;
  }
});

onMounted(() => {
  themeStore.setTheme();
});
</script>

<template>
  <IconButton
    :aria-label="$t('widgets.HeaderBlock.ThemeButton.ariaLabel')"
    @click="themeStore.changeTheme"
  >
    <component :is="themeIcon" aria-hidden="true" :class="$style.icon" />
  </IconButton>
</template>

<style module lang="scss">
.icon {
  cursor: pointer;
  color: var(--color-text-tertiary);
  transition: all 0.4s ease;

  &:hover {
    color: var(--color-primary);
    transition: all 0.2s ease;
  }
}
</style>
