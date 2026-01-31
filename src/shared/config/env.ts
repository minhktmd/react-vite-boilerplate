/**
 * Validate and export import.meta.env values.
 * Add Zod schemas as needed for runtime validation.
 */
export const env = {
  MODE: import.meta.env.MODE,
  DEV: import.meta.env.DEV,
  PROD: import.meta.env.PROD,
  VITE_API_URL: import.meta.env.VITE_API_URL as string | undefined,
} as const
