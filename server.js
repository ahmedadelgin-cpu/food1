import express from 'express';
import checkout from './api/checkout.js';
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const HOST = '0.0.0.0';

// In-memory gzip cache keyed by file path + mtimeMs (zero external deps, instant repeat responses)
const assetCache = new Map();

function sendOptimizedFile(req, res, fileName, contentType, cacheControl) {
  const filePath = path.join(__dirname, fileName);
  fs.stat(filePath, (statErr, stats) => {
    if (statErr) {
      res.status(404).end('Not found');
      return;
    }

    const etag = `W/"${stats.size.toString(16)}-${Math.floor(stats.mtimeMs).toString(16)}"`;
    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', cacheControl);
    res.setHeader('Vary', 'Accept-Encoding');
    res.setHeader('ETag', etag);

    if (req.headers['if-none-match'] === etag) {
      res.status(304).end();
      return;
    }

    const cached = assetCache.get(filePath);
    const acceptEncoding = String(req.headers['accept-encoding'] || '');
    const useGzip = acceptEncoding.includes('gzip');

    const serveBuffer = (raw, gz) => {
      if (useGzip) {
        res.setHeader('Content-Encoding', 'gzip');
        res.setHeader('Content-Length', gz.length);
        res.end(gz);
      } else {
        res.setHeader('Content-Length', raw.length);
        res.end(raw);
      }
    };

    if (cached && cached.mtimeMs === stats.mtimeMs) {
      serveBuffer(cached.raw, cached.gz);
      return;
    }

    fs.readFile(filePath, (readErr, raw) => {
      if (readErr) {
        res.status(500).end('Error reading file');
        return;
      }
      zlib.gzip(raw, { level: 6 }, (gzErr, gz) => {
        if (gzErr) {
          res.setHeader('Content-Length', raw.length);
          res.end(raw);
          return;
        }
        assetCache.set(filePath, { mtimeMs: stats.mtimeMs, raw, gz });
        serveBuffer(raw, gz);
      });
    });
  });
}

const HTML_CACHE = 'public, max-age=0, must-revalidate';
const JS_CACHE = 'public, max-age=0, must-revalidate';
const JSON_CACHE = 'public, max-age=0, must-revalidate';

app.get(['/', '/index.html'], (req, res) => {
  sendOptimizedFile(req, res, 'index.html', 'text/html; charset=utf-8', HTML_CACHE);
});

app.get(['/orders', '/orders.html'], (req, res) => {
  sendOptimizedFile(req, res, 'orders.html', 'text/html; charset=utf-8', HTML_CACHE);
});

app.get(['/contact', '/contact.html'], (req, res) => {
  sendOptimizedFile(req, res, 'contact.html', 'text/html; charset=utf-8', HTML_CACHE);
});

app.get('/firebase-applet-config.json', (req, res) => {
  sendOptimizedFile(req, res, 'firebase-applet-config.json', 'application/json; charset=utf-8', JSON_CACHE);
});

app.get('/firebase-client.js', (req, res) => {
  sendOptimizedFile(req, res, 'firebase-client.js', 'application/javascript; charset=utf-8', JS_CACHE);
});

app.get('/catalog-data.js', (req, res) => {
  sendOptimizedFile(req, res, 'catalog-data.js', 'application/javascript; charset=utf-8', JS_CACHE);
});

app.all('/api/checkout', checkout);

app.get('/checkout-pricing.js', (req, res) => {
  sendOptimizedFile(req, res, 'checkout-pricing.js', 'application/javascript; charset=utf-8', JS_CACHE);
});

app.get('/geo-data.js', (req, res) => {
  sendOptimizedFile(req, res, 'geo-data.js', 'application/javascript; charset=utf-8', JS_CACHE);
});

app.use((req, res) => {
  res.status(404);
  sendOptimizedFile(req, res, 'index.html', 'text/html; charset=utf-8', HTML_CACHE);
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
