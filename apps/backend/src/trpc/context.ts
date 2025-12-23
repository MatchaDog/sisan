import type { inferRouterInputs, inferRouterOutputs } from '@trpc/server';
import type { AppRouter } from './root';
import type { FetchCreateContextFnOptions } from '@trpc/server/adapters/fetch';
import { auth } from '../auth';

export async function createContext(opts: FetchCreateContextFnOptions) {
  const session = await auth.api.getSession({
    headers: opts.req.headers,
  });

  return {
    userId: session?.user?.id || null,
    session: session,
  };
}

export type Context = Awaited<ReturnType<typeof createContext>>;

export type RouterInputs = inferRouterInputs<AppRouter>;
export type RouterOutputs = inferRouterOutputs<AppRouter>;