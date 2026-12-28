import {Router, type Request, type Response} from 'express';
import {isSmtpConfigured} from '../config/env.ts';
import {getDatabaseStatus} from '../db/connect.ts';

export const healthRouter = Router();

healthRouter.get('/', (_req: Request, res: Response) => {
  const databaseStatus = getDatabaseStatus();
  const emailConfigured = isSmtpConfigured();

  const healthy =
    databaseStatus === 'connected' || databaseStatus === 'unconfigured';

  res.status(healthy ? 200 : 503).json({
    status: healthy ? 'ok' : 'degraded',
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
    services: {
      api: 'up',
      database: databaseStatus,
      email: emailConfigured ? 'configured' : 'unconfigured',
    },
  });
});
