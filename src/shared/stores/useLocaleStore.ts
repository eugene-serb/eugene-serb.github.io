import { defineStore } from 'pinia';
import { onMounted, onScopeDispose, ref, watch } from 'vue';

export const enum Locale {
  EN = 'en',
  RU = 'ru',
}

const ALLOWED_LOCALES: string[] = [Locale.EN, Locale.RU];

const LOCAL_STORAGE_KEY = 'es-locale';

export const useLocaleStore = defineStore('useLocaleStore', () => {
  const preferredLocale = ref(Locale.EN);

  function setLocale(value: Locale) {
    preferredLocale.value = value;
  }

  function setLocaleToLocalStorage(locale: Locale) {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(locale));
    } catch (e) {
      console.error('[ERROR] Failed to save locale settings. Details:', e);
    }
  }

  const unwatch = watch(preferredLocale, setLocaleToLocalStorage);

  function getLocaleFromLocalStorage() {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEY);

      if (!raw) {
        return Locale.EN;
      }

      const locale = JSON.parse(raw);

      if (!locale || typeof locale !== 'string' || !ALLOWED_LOCALES.includes(locale)) {
        return Locale.EN;
      }

      return locale as Locale;
    } catch {
      return Locale.EN;
    }
  }

  onMounted(() => {
    preferredLocale.value = getLocaleFromLocalStorage();
    setLocaleToLocalStorage(preferredLocale.value);
  });

  onScopeDispose(() => {
    unwatch();
  });

  return {
    setLocale,
    preferredLocale,
  };
});
