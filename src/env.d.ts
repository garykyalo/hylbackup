/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SUPABASE_URL: string;
  readonly VITE_SUPABASE_ANON_KEY: string;
  readonly VITE_BASE_URL: string;
  // add any other env variables here
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
