export default {
  '*': () => [
    'knip --cache',
    'eslint . --cache',
    'stylelint "src/**/*.{vue,scss}"',
    'prettier --check .',
    'vue-tsc --build',
  ],
};
