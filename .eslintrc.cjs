module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true,
  },
  extends: [
    '@vue/eslint-config-airbnb-with-typescript',
  ],
  parserOptions: {
    parser: '@typescript-eslint/parser',
    ecmaVersion: 'latest',
    sourceType: 'module',
    extraFileExtensions: ['.vue'],
    project: ['./tsconfig.json', './tsconfig.app.json', './tsconfig.node.json'], // 這行很重要，必須指向你的 tsconfig
  },
  plugins: ['vue', '@typescript-eslint'],
  rules: {
    'vuejs-accessibility/label-has-for': 'off',
    'vuejs-accessibility/form-control-has-label': 'off',
    'vuejs-accessibility/click-events-have-key-events': 'off',
    '@typescript-eslint/space-before-function-paren': ['error', {
      anonymous: 'always', // 匿名函數，如 function () {}
      named: 'always', // 具名函數，如 function name () {} <--- 這是你要的
      asyncArrow: 'always', // Async 箭頭函數，如 async () => {}
    }],
  },
};
