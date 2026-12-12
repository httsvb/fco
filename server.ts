import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import {
  probeAllEventStatuses,
  type EventStatusInfo,
} from './src/utils/eventStatus.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const CACHE_TTL_MS = 60_000;
let cachedStatuses: EventStatusInfo[] | null = null;
let cachedAt = 0;
let inflightProbe: Promise<EventStatusInfo[]> | null = null;

async function getLiveEventStatuses(forceRefresh: boolean): Promise<{
  events: EventStatusInfo[];
  checkedAt: number;
  cached: boolean;
}> {
  const now = Date.now();
  if (!forceRefresh && cachedStatuses && now - cachedAt < CACHE_TTL_MS) {
    return { events: cachedStatuses, checkedAt: cachedAt, cached: true };
  }
  if (!inflightProbe) {
    inflightProbe = probeAllEventStatuses()
      .then((res) => {
        cachedStatuses = res;
        cachedAt = Date.now();
        return res;
      })
      .finally(() => {
        inflightProbe = null;
      });
  }
  const events = await inflightProbe;
  return { events, checkedAt: cachedAt, cached: false };
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.get('/api/events/status', async (req, res) => {
    try {
      const force = req.query.refresh === '1' || req.query.refresh === 'true';
      const data = await getLiveEventStatuses(force);
      res.setHeader('Cache-Control', 'no-store');
      res.json(data);
    } catch (err) {
      res.status(500).json({
        error: err instanceof Error ? err.message : 'Failed to probe event statuses',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[FCO Auto-Pilot] Server listening on http://localhost:${PORT}`);
  });
}

void startServer();
