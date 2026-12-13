<template>
  <button type="button" :class="$style.button">
    <div :class="$style.iconWrapper">
      <slot />
    </div>
  </button>
</template>

<style module lang="scss">
.button {
  border: 0;
  background: transparent;
}

.iconWrapper {
  width: 24px;
  min-width: 24px;
  height: 24px;
  min-height: 24px;

  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
}
</style>
