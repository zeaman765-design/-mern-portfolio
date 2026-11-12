import { Request, Response } from 'express';
import { getDatabaseStatus } from '../config/db';
import { env } from '../config/env';
import { isMailerConfigured } from '../config/mailer';

export function getHealth(_req: Request, res: Response): void {
  res.status(200).json({
    success: true,
    status: 'ok',
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    environment: env.NODE_ENV,
    services: {
      database: getDatabaseStatus(),
      mailerConfigured: isMailerConfigured(),
    },
  });
}

