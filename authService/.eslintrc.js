module.exports = {
    parser: '@typescript-eslint/parser',
    parserOptions: {
        project: 'tsconfig.json',
        tsconfigRootDir: __dirname,
        sourceType: 'module',
    },
    plugins: ['@typescript-eslint/eslint-plugin'],
    extends: [
        'airbnb-base',
        'plugin:@typescript-eslint/recommended',
        'plugin:prettier/recommended',
    ],
    root: true,
    env: {
        node: true,
        jest: true,
    },
    ignorePatterns: ['.eslintrc.js','src/migrations/**/*.ts'],
    rules: {
        'import/prefer-default-export': 'off',
        'import/no-extraneous-dependencies':'off',
        'import/extensions':'off',
        'no-useless-constructor':'off',
        'no-empty-function':'off',
        'import/no-unresolved': 'off',
        'class-methods-use-this': 'off',
        '@typescript-eslint/interface-name-prefix': 'off',
        '@typescript-eslint/explicit-function-return-type': 'off',
        '@typescript-eslint/explicit-module-boundary-types': 'off',
        '@typescript-eslint/no-explicit-any': 'off',
        'consistent-return': 'off',
    },
};