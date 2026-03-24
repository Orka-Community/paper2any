import { Hono } from 'hono';
import type { ProcessRequest } from '../types/index.js';
import { DocumentProcessor } from '../services/DocumentProcessor.js';

export function createProcessRoutes(processor: DocumentProcessor) {
  const routes = new Hono();

  routes.post('/', async (c) => {
    try {
      const body = await c.req.json() as ProcessRequest;
      const { text, images, outputFormat = 'markdown' } = body;

      if (!text && (!images || images.length === 0)) {
        return c.json({ error: 'Text or images required' }, 400);
      }

      const result = await processor.process({ text, images, outputFormat });
      return c.json(result);
    } catch (error) {
      console.error('Error:', error);
      return c.json({
        error: 'Processing failed',
        details: error instanceof Error ? error.message : 'Unknown error',
      }, 500);
    }
  });

  return routes;
}
