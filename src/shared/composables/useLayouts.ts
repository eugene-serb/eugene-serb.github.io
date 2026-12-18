import type { Component } from 'vue';
import { computed } from 'vue';
import { useRoute } from 'vue-router';

/**
 * Тип списка лейаутов.
 */
export type Layouts = {
  /**
   * Компонент лейаута.
   */
  [index: string]: Component | HTMLElement;
};

const HTML_DIV_ELEMENT = 'div' as unknown as HTMLDivElement;

/**
 * Композабл для получения соответствующего лейаута маршруту.
 */
export function useLayouts(layouts: Layouts) {
  const route = useRoute();

  const layout = computed(() => {
    const routeLayout = route?.meta?.layout;

    return routeLayout && typeof routeLayout === 'string'
      ? (layouts[routeLayout] ?? HTML_DIV_ELEMENT)
      : HTML_DIV_ELEMENT;
  });

  return {
    layout,
  };
}
