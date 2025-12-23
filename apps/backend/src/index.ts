import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { trpcServer } from '@hono/trpc-server';
import { appRouter } from './trpc/root';
import { auth } from './auth';
import { createContext } from './trpc/context';

const app = new Hono();

app.use('*', cors({
  origin: ['http://localhost:3000'],
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));

app.on(['POST', 'GET'], '/api/auth/**', (c) => {
    return auth.handler(c.req.raw);
});

app.use('/trpc/*', trpcServer({
  router: appRouter,
  createContext: createContext,
}));

app.get('/health', (c) => c.json({ status: 'ok' }));

Bun.serve({
  port: 8080,
  fetch: app.fetch,
});

console.log('Backend running on http://localhost:8080');
