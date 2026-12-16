import { createApp } from 'vue';

import App from './App.vue';
import { head, i18n, router, store } from './providers';

export const app = createApp(App).use(store).use(router).use(i18n).use(head);
