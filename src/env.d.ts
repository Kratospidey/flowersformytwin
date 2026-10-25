declare module '*.png' { const src: string; export default src; }
declare module '*.gif' { const src: string; export default src; }
interface ImportMetaEnv { readonly VITE_DEMO?: string }
interface ImportMeta { readonly env: ImportMetaEnv }
declare module '*.json' { const v: string[]; export default v; }
declare module '*.webp' { const src: string; export default src; }
