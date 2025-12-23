import { AiHome } from '@/pages/ai/router'
import { Home } from '@/pages/home/router'
import { Login } from '@pages/login'
import { SignUp } from '@pages/sign-up'
import { Dashboard } from '@pages/dashboard'
import { NotFound } from '@pages/not-found'
import { Root } from '@pages/root'
import { ProtectedLayout } from './components/layout/protected-layout'
import { authClient } from './lib/auth-client'
import {
  RouterProvider,
  createBrowserHistory,
  createRootRoute,
  createRoute,
  createRouter,
  redirect,
} from '@tanstack/react-router'
import { z } from 'zod'

const rootRoute = createRootRoute({
  component: Root,
})

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: Login,
  beforeLoad: async () => {
    const { data } = await authClient.getSession()
    if (data?.session) {
      throw redirect({ to: '/ai' })
    }
  },
})

const signUpRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/sign-up',
  component: SignUp,
  beforeLoad: async () => {
    const { data } = await authClient.getSession()
    if (data?.session) {
      throw redirect({ to: '/ai' })
    }
  },
})

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
  beforeLoad: async () => {
    const { data } = await authClient.getSession()
    if (data?.session) {
      throw redirect({ to: '/ai' })
    }
  },
})

// AI routes
const aiSearchParameters = z.object({
  categoryId: z.string().catch(''),
})

const aiRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/ai',
  component: AiHome,
  validateSearch: (search) => aiSearchParameters.parse(search),
})

// Protected route - redirects to login if not authenticated
const protectedRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'protected',
  component: ProtectedLayout,
})

const dashboardRoute = createRoute({
  getParentRoute: () => protectedRoute,
  path: '/dashboard',
  component: Dashboard,
})

// Not found route
const notFoundRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '*',
  component: NotFound,
})

const routeTree = rootRoute.addChildren([
  loginRoute, 
  signUpRoute, 
  homeRoute, 
  aiRoute, 
  protectedRoute.addChildren([
    dashboardRoute
  ]), 
  notFoundRoute
])

const browserHistory = createBrowserHistory()

const router = createRouter({
  routeTree,
  defaultPreload: 'intent',
  defaultPendingComponent: () => <div>Loading...</div>,
  defaultErrorComponent: ({ error }) => <div>Error: {error?.message}</div>,
  history: browserHistory,
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

export const Router = () => {
  return <RouterProvider router={router} />
}
