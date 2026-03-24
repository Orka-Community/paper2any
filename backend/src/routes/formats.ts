import { Hono } from 'hono';
import { FormatService } from '../services/FormatService.js';

export function createFormatsRoutes(formatService: FormatService) {
  const routes = new Hono();

  routes.get('/', (c) => {
    return c.json(formatService.getFormats());
  });

  return routes;
}
