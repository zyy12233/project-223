import skipFormatting from '@vue/eslint-config-prettier/skip-formatting';
import { defineConfigWithVueTs, vueTsConfigs } from '@vue/eslint-config-typescript';
import pluginVue from 'eslint-plugin-vue';
import tsEslint from 'typescript-eslint';

export default defineConfigWithVueTs(
  {
    name: 'app/files-to-lint',
    files: ['**/*.{ts,mts,tsx,vue}'],
  },

  {
    name: 'app/files-to-ignore',
    ignores: ['**/dist/**', '**/dist-ssr/**', '**/coverage/**'],
  },

  pluginVue.configs['flat/essential'],
  tsEslint.configs.recommended,
  vueTsConfigs.recommended,
  skipFormatting,

  {
    // 自定义规则
    rules: {
      '@typescript-eslint/no-unused-vars': 'warn', // 不允许未使用的变量，默认error

      'vue/multi-word-component-names': 'off', // 组件名称可以是一个单词
    },
  }
);
