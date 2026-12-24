import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;
const HOST = '0.0.0.0';

app.get(['/', '/index.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get(['/orders', '/orders.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'orders.html'));
});

app.get(['/contact', '/contact.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'contact.html'));
});

app.get('/firebase-applet-config.json', (_req, res) => {
  res.sendFile(path.join(__dirname, 'firebase-applet-config.json'));
});

app.get('/firebase-client.js', (_req, res) => {
  res.type('application/javascript').sendFile(path.join(__dirname, 'firebase-client.js'));
});

app.get('/catalog-data.js', (_req, res) => {
  res.type('application/javascript').sendFile(path.join(__dirname, 'catalog-data.js'));
});

app.get('/geo-data.js', (_req, res) => {
  res.type('application/javascript').sendFile(path.join(__dirname, 'geo-data.js'));
});

app.use((_req, res) => {
  res.status(404).sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
