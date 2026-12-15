import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const PORT = 3000;
const TMDB_BASE = 'https://api.themoviedb.org/3';

interface CacheEntry {
  data: unknown;
  expiresAt: number;
}

const tmdbCache = new Map<string, CacheEntry>();
const CACHE_TTL_MS = 15 * 60 * 1000;

function getTmdbAuth(): { headers: Record<string, string>; queryParam: string } | null {
  const bearer = process.env.TMDB_READ_ACCESS_TOKEN?.trim();
  const apiKey = process.env.TMDB_API_KEY?.trim();

  if (bearer) {
    return {
      headers: {
        Authorization: `Bearer ${bearer}`,
        Accept: 'application/json',
      },
      queryParam: '',
    };
  }
  if (apiKey) {
    return {
      headers: { Accept: 'application/json' },
      queryParam: `api_key=${encodeURIComponent(apiKey)}`,
    };
  }
  return null;
}

async function fetchTmdb(endpointPath: string, extraParams = ''): Promise<{ status: number; data: unknown }> {
  const auth = getTmdbAuth();
  if (!auth) {
    return { status: 200, data: { configured: false } };
  }

  const cacheKey = `${endpointPath}?${extraParams}`;
  const cached = tmdbCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return { status: 200, data: cached.data };
  }

  const separator = endpointPath.includes('?') ? '&' : '?';
  const queryParts = [extraParams, auth.queryParam].filter(Boolean).join('&');
  const url = `${TMDB_BASE}${endpointPath}${queryParts ? `${separator}${queryParts}` : ''}`;

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    const response = await fetch(url, {
      headers: auth.headers,
      signal: controller.signal,
    });
    clearTimeout(timeout);

    if (response.status === 401) {
      return { status: 502, data: { configured: true, error: 'Invalid TMDB credentials' } };
    }
    if (response.status === 429) {
      return { status: 429, data: { configured: true, error: 'TMDB rate limit reached. Please try again shortly.' } };
    }
    if (!response.ok) {
      return { status: response.status, data: { configured: true, error: `TMDB returned status ${response.status}` } };
    }

    const json = await response.json();
    const payload = { configured: true, payload: json };
    tmdbCache.set(cacheKey, { data: payload, expiresAt: Date.now() + CACHE_TTL_MS });
    return { status: 200, data: payload };
  } catch (err) {
    const message = err instanceof Error && err.name === 'AbortError'
      ? 'TMDB request timed out'
      : 'Unable to reach TMDB service';
    return { status: 502, data: { configured: true, error: message } };
  }
}

function parsePositiveInt(raw: string): number | null {
  if (!/^\d{1,10}$/.test(raw)) return null;
  const num = Number(raw);
  return Number.isSafeInteger(num) && num > 0 ? num : null;
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    const auth = getTmdbAuth();
    res.json({
      status: 'ok',
      tmdbConfigured: Boolean(auth),
    });
  });

  app.get('/api/tmdb/movie/:id', async (req, res) => {
    const id = parsePositiveInt(req.params.id);
    if (!id) {
      res.status(400).json({ error: 'Invalid movie ID' });
      return;
    }
    const result = await fetchTmdb(`/movie/${id}`, 'append_to_response=credits,videos,release_dates');
    res.status(result.status).json(result.data);
  });

  app.get('/api/tmdb/tv/:id', async (req, res) => {
    const id = parsePositiveInt(req.params.id);
    if (!id) {
      res.status(400).json({ error: 'Invalid series ID' });
      return;
    }
    const result = await fetchTmdb(`/tv/${id}`, 'append_to_response=credits,videos,content_ratings');
    res.status(result.status).json(result.data);
  });

  app.get('/api/tmdb/tv/:id/season/:seasonNumber', async (req, res) => {
    const id = parsePositiveInt(req.params.id);
    const seasonNumber = /^\d{1,3}$/.test(req.params.seasonNumber) ? Number(req.params.seasonNumber) : null;
    if (!id || seasonNumber === null) {
      res.status(400).json({ error: 'Invalid series or season number' });
      return;
    }
    const result = await fetchTmdb(`/tv/${id}/season/${seasonNumber}`);
    res.status(result.status).json(result.data);
  });

  app.get('/api/tmdb/search', async (req, res) => {
    const rawQuery = typeof req.query.q === 'string' ? req.query.q.trim() : '';
    if (!rawQuery || rawQuery.length > 100) {
      res.status(400).json({ error: 'Query must be between 1 and 100 characters' });
      return;
    }
    const result = await fetchTmdb('/search/multi', `query=${encodeURIComponent(rawQuery)}&include_adult=false`);
    res.status(result.status).json(result.data);
  });

  const isProd = process.env.NODE_ENV === 'production';

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CINEVERSE server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
