import { useHead, type UseHeadInput } from '@unhead/vue';
import { computed, onScopeDispose, type Ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';

import { Locale } from '../stores';

export function usePageMeta(pageMeta: Ref<Record<Locale, UseHeadInput>>) {
  const { locale } = useI18n();

  const meta = computed(() => pageMeta.value[locale.value as Locale]);

  const entry = useHead(meta.value);

  const unwatch = watch(locale, () => {
    const meta = pageMeta.value[locale.value as Locale];

    if (!meta) {
      entry.dispose();
      return;
    }

    entry.patch(meta);
  });

  onScopeDispose(() => {
    unwatch();
  });
}
