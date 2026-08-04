/// <reference types="vite/client" />

// Without this, `import.meta.env.VITE_API_URL` — which the scaffold's own
// services/api.ts uses — fails typecheck with "Property 'env' does not exist on
// type 'ImportMeta'", on every generated app, in code the app author never
// wrote.
//
// A file rather than `"types": ["vite/client"]` in tsconfig: setting that key
// restricts ambient types to ONLY what it lists, silently dropping every other
// @types package the app may rely on.
