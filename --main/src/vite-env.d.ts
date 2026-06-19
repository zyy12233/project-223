/// <reference types="vite/client" />
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
/**
 * import.meta.env 类型
 */
interface ImportMetaEnv {
  /** 系统标题 */
  readonly VITE_APP_TITLE: string;
}

/// <reference types="vite-plugin-svg-icons/client" />

declare module 'virtual:svg-icons-register' {
  const register: () => void;
  export default register;
}
