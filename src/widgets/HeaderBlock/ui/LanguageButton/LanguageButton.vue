<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { watch } from 'vue';
import { useI18n } from 'vue-i18n';

import LanguageIcon from '@/shared/assets/icons/language.svg';
import { Locale, useLocaleStore } from '@/shared/stores';
import { IconButton } from '@/shared/ui/IconButton';

const { locale } = useI18n();
const localeStore = useLocaleStore();
const { preferredLocale } = storeToRefs(localeStore);

function changeLanguage() {
  const value = locale.value === Locale.EN ? Locale.RU : Locale.EN;
  localeStore.setLocale(value);
}

watch(preferredLocale, (value) => {
  locale.value = value;
});
</script>

<template>
  <IconButton
    :aria-label="$t('widgets.HeaderBlock.LanguageButton.ariaLabel')"
    @click="changeLanguage"
  >
    <LanguageIcon aria-hidden="true" :class="$style.icon" />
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
