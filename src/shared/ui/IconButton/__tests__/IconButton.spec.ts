import { mount } from '@vue/test-utils';
import { describe, expect, test } from 'vitest';

import LanguageIcon from '@/shared/assets/icons/language.svg';

import IconButton from '../IconButton.vue';

describe('IconButton', () => {
  test('if no icon is passed to the slot, it contains no icon', () => {
    const wrapper = mount(IconButton);

    expect(wrapper.find('svg').exists()).toBe(false);
  });

  test('if icon is passed to the slot, it contains icon', () => {
    const wrapper = mount(IconButton, {
      slots: {
        default: LanguageIcon,
      },
    });

    expect(wrapper.find('svg').exists()).toBe(true);
  });
});
