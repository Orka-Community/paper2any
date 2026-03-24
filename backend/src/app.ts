import { Hono } from 'hono';
import { cors } from 'hono/cors';

import { config } from './config/index.js';
import { LLMService, FormatService, DocumentProcessor } from './services/index.js';
import { healthRoutes } from './routes/health.js';
import { createFormatsRoutes } from './routes/formats.js';
import { createProcessRoutes } from './routes/process.js';

export function createApp() {
  // Services (Dependency Injection)
  const llmService = new LLMService(config.openaiApiKey);
  const formatService = new FormatService();
  const processor = new DocumentProcessor(llmService, formatService);

  // App
  const app = new Hono();

  // Middleware
  app.use('*', cors({ origin: '*' }));

  // Routes
  app.route('/api/health', healthRoutes);
  app.route('/api/formats', createFormatsRoutes(formatService));
  app.route('/api/process', createProcessRoutes(processor));

  return app;
}
