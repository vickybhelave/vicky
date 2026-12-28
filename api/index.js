import { connectDatabase, isMongoConnected } from '../server/config/db.js';
import { createCmsApp } from '../server/app.js';

let cmsInstance = null;
let readyWithMongo = false;
let lastAttemptAt = 0;

async function ensureConnectedAndReady() {
  if (!cmsInstance) {
    cmsInstance = createCmsApp({ disableStatic: true });
  }

  const now = Date.now();
  if (!isMongoConnected() && now - lastAttemptAt > 10000) {
    lastAttemptAt = now;
    try {
      await connectDatabase();
    } catch (err) {
      console.warn(
        `Serverless MongoDB connection notice: ${err?.message || err}. Running with fallback storage.`
      );
    }
  }

  if (isMongoConnected() && !readyWithMongo) {
    await cmsInstance.ensureReady();
    readyWithMongo = true;
  } else if (!isMongoConnected() && !readyWithMongo) {
    await cmsInstance.ensureReady();
  }

  return cmsInstance.app;
}

export default async function handler(req, res) {
  const app = await ensureConnectedAndReady();
  return app(req, res);
}
