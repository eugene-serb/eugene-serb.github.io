<script setup lang="ts">
import { LanguageButton } from './ui/LanguageButton';
import { ThemeButton } from './ui/ThemeButton';
</script>

<script setup lang="ts"></script>

<template>
  <header :class="$style.header" data-id="header-block">
    <div :class="$style.rightMenu">
      <ThemeButton />
      <LanguageButton />
    </div>
  </header>
</template>

<style module lang="scss">
.header {
  width: 100%;
  margin: 8px 0 0;
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  align-items: center;
  gap: 8px;
}

.rightMenu {
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  align-items: center;
  gap: 12px;
}
</style>
