export default {
  '*.{js,ts,jsx,tsx,mjs,cjs,mts,vue}': ['eslint --cache', 'prettier --check'],
  '*.{scss,css,vue}': ['stylelint', 'prettier --check'],
  '*.{json,md}': ['prettier --check'],
};
