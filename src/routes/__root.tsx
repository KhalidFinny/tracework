import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/router-devtools'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'

export const Route = createRootRoute({
  component: () => (
    <>
      <div className="p-2 flex gap-2 font-bold font-mono border-b p-4">
        <Link to="/" className="[&.active]:font-bold text-xl">
          TraceWork
        </Link>
      </div>
      <div className="p-4 container mx-auto">
        <Outlet />
      </div>
      <TanStackRouterDevtools />
      <ReactQueryDevtools />
    </>
  ),
})
