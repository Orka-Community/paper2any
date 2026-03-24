import { serve } from '@hono/node-server';
import { config } from './config/index.js';
import { createApp } from './app.js';

const app = createApp();

console.log(`🚀 Paper2Any API running on http://localhost:${config.port}`);
serve({ fetch: app.fetch, port: config.port });
