import { defineConfig } from 'vite-plus';

export default defineConfig({
    staged: {
        '*': 'vp check --fix',
    },
    fmt: {
        singleQuote: true,
        tabWidth: 4,
        ignorePatterns: ['dist/**'],
    },
    lint: {
        jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
        rules: {
            'vite-plus/prefer-vite-plus-imports': 'error',
            'typescript/explicit-function-return-type': 'error',
        },
        options: { typeAware: true, typeCheck: true },
        ignorePatterns: ['dist/**'],
    },
    run: {
        cache: true,
    },
});
