export default {
  '*.{js,ts,jsx,tsx,mjs,cjs,mts,vue}': ['eslint --cache', 'prettier --check'],
  '*.{scss,css}': ['stylelint', 'prettier --check'],
  '*.{json,md}': ['prettier --check'],
};
