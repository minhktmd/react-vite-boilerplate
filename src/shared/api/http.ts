import ky from 'ky'

export const http = ky.create({
  prefixUrl: import.meta.env.VITE_API_URL ?? '/api',
  retry: 1,
  timeout: 30_000,
})
