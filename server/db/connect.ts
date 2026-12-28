import mongoose from 'mongoose';
import {env, isDatabaseConfigured} from '../config/env.ts';

let connectionPromise: Promise<typeof mongoose> | null = null;

export type DatabaseStatus = 'connected' | 'connecting' | 'disconnected' | 'unconfigured';

export function getDatabaseStatus(): DatabaseStatus {
  if (!isDatabaseConfigured()) {
    return 'unconfigured';
  }
  switch (mongoose.connection.readyState) {
    case 1:
      return 'connected';
    case 2:
      return 'connecting';
    default:
      return 'disconnected';
  }
}

export async function connectDatabase(): Promise<boolean> {
  if (!isDatabaseConfigured()) {
    return false;
  }

  if (mongoose.connection.readyState === 1) {
    return true;
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(env.mongodbUri, {
        serverSelectionTimeoutMS: 5000,
        maxPoolSize: 10,
      })
      .finally(() => {
        connectionPromise = null;
      });
  }

  try {
    const instance = await connectionPromise;
    return instance.connection.readyState === 1;
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown database error';
    console.error(`[db] MongoDB connection failed: ${message}`);
    return false;
  }
}
