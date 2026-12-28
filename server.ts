import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import express from 'express';
import helmet from 'helmet';
import {env, isDatabaseConfigured} from './server/config/env.ts';
import {connectDatabase} from './server/db/connect.ts';
import {errorHandler, notFoundApiHandler} from './server/middleware/errorHandler.ts';
import {contactRouter} from './server/routes/contact.ts';
import {healthRouter} from './server/routes/health.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function bootstrap(): Promise<void> {
  const app = express();

  app.set('trust proxy', 1);

  app.use(
    helmet({
      contentSecurityPolicy: false,
      crossOriginEmbedderPolicy: false,
      crossOriginResourcePolicy: {policy: 'cross-origin'},
    })
  );

  app.use(express.json({limit: '16kb'}));
  app.use(express.urlencoded({extended: false, limit: '16kb'}));

  app.use('/api/health', healthRouter);
  app.use('/api/contact', contactRouter);
  app.get('/api/resume/download', (_req, res) => {
    const filename = 'Uday_Deshpande_R_d02c763f.pdf';
    const downloadName = 'Uday_Vaibhav_Deshpande_Resume.pdf';
    const candidates = [
      path.resolve(__dirname, 'dist', 'assets', 'aistudio', filename),
      path.resolve(__dirname, 'public', 'assets', 'aistudio', filename),
    ];
    const target = candidates.find((candidate) => fs.existsSync(candidate));
    if (!target) {
      res.status(404).json({success: false, error: 'Resume file not found.'});
      return;
    }
    res.setHeader('Content-Type', 'application/pdf');
    res.download(target, downloadName, (err) => {
      if (err && !res.headersSent) {
        res.status(500).json({success: false, error: 'Unable to download resume.'});
      }
    });
  });
  app.use('/api', notFoundApiHandler);

  if (isDatabaseConfigured()) {
    void connectDatabase();
  }

  if (!env.isProduction) {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, {index: false, maxAge: '1d'}));
    app.get('*', (_req, res) => {
      const indexFile = path.resolve(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(503).send('Production build not found. Run npm run build first.');
      }
    });
  }

  app.use(errorHandler);

  app.listen(env.port, '0.0.0.0', () => {
    console.log(
      `Portfolio server listening on http://localhost:${env.port} (${env.nodeEnv})`
    );
  });
}

bootstrap().catch((error) => {
  console.error('[server] Fatal startup error:', error);
  process.exit(1);
});
