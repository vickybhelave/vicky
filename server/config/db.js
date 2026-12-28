import mongoose from 'mongoose';

let connectionPromise = null;
let lastConnectionError = '';

export function getMongoUri() {
  return process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/vicky-portfolio-cms';
}

export function isMongoConnected() {
  return mongoose.connection.readyState === 1;
}

export function getLastMongoError() {
  return isMongoConnected() ? '' : lastConnectionError;
}

export async function connectDatabase(customUri) {
  const isServerless = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
  if (isServerless && !customUri && !process.env.MONGODB_URI) {
    lastConnectionError = 'MONGODB_URI is not configured in serverless environment.';
    throw new Error(lastConnectionError);
  }
  const uri = customUri || getMongoUri();
  if (mongoose.connection.readyState === 1) {
    lastConnectionError = '';
    return mongoose.connection;
  }
  if (connectionPromise) {
    return connectionPromise;
  }

  mongoose.set('strictQuery', true);
  connectionPromise = mongoose
    .connect(uri, {
      serverSelectionTimeoutMS: 10000,
    })
    .then((conn) => {
      lastConnectionError = '';
      console.log(`MongoDB connected: ${conn.connection.name}`);
      return conn.connection;
    })
    .catch((err) => {
      lastConnectionError = err?.message || String(err);
      connectionPromise = null;
      throw err;
    });

  return connectionPromise;
}

export async function disconnectDatabase() {
  connectionPromise = null;
  lastConnectionError = '';
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}
