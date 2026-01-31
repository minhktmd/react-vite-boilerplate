import { QueryProvider } from './QueryProvider'
import { ToasterProvider } from './ToasterProvider'
import { RouterProvider } from './RouterProvider'
import { AppRoutes } from '@/app/router/routes'

export const Providers = () => (
  <QueryProvider>
    <RouterProvider>
      <AppRoutes />
      <ToasterProvider />
    </RouterProvider>
  </QueryProvider>
)
