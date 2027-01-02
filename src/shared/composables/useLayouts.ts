import type { Component, VNode } from 'vue';
import { computed, h } from 'vue';
import { useRoute } from 'vue-router';

/**
 * Тип списка лейаутов.
 */
export type Layouts = {
  /**
   * Компонент лейаута.
   */
  [index: string]: Component | VNode;
};

const DIV_ELEMENT = h('div');

/**
 * Композабл для получения соответствующего маршруту лейаута.
 */
export function useLayouts(layouts: Layouts) {
  const route = useRoute();

  const layout = computed(() => {
    const routeLayout = route?.meta?.layout;

    return routeLayout && typeof routeLayout === 'string'
      ? (layouts[routeLayout] ?? DIV_ELEMENT)
      : DIV_ELEMENT;
  });

  return {
    layout,
  };
}
