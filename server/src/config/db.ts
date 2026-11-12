import mongoose from 'mongoose';
import { env, isPlaceholderValue } from './env';

export type DatabaseStatus = 'connected' | 'disconnected' | 'not_configured';

let listenersAttached = false;

export function isDatabaseConfigured(): boolean {
  return Boolean(env.MONGODB_URI && !isPlaceholderValue(env.MONGODB_URI));
}

export function isDatabaseConnected(): boolean {
  return mongoose.connection.readyState === 1;
}

export function getDatabaseStatus(): DatabaseStatus {
  if (!isDatabaseConfigured()) {
    return 'not_configured';
  }
  return isDatabaseConnected() ? 'connected' : 'disconnected';
}

export async function connectDatabase(): Promise<boolean> {
  if (!isDatabaseConfigured() || !env.MONGODB_URI) {
    console.warn(
      '[Database] MONGODB_URI is not configured or uses placeholder values. Running in offline fallback mode for projects.'
    );
    return false;
  }

  if (!listenersAttached) {
    mongoose.connection.on('connected', () => {
      console.log('[Database] Connected to MongoDB Atlas.');
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('[Database] Disconnected from MongoDB.');
    });

    mongoose.connection.on('error', (err) => {
      console.error('[Database] MongoDB connection error:', err.message);
    });

    listenersAttached = true;
  }

  try {
    await mongoose.connect(env.MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    return true;
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown connection error';
    console.error(`[Database] Failed to connect to MongoDB Atlas: ${message}`);
    return false;
  }
}

export async function disconnectDatabase(): Promise<void> {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}

