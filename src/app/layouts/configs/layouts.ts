import type { Layouts } from '@/shared/composables';

import { LayoutDefault } from '../ui/LayoutDefault';

export const enum LAYOUTS {
  DEFAULT = 'DEFAULT',
}

export const layouts: Layouts = {
  [LAYOUTS.DEFAULT]: LayoutDefault,
};
