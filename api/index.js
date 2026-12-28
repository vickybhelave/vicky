import { connectDatabase } from '../server/config/db.js';
import { createCmsApp } from '../server/app.js';

let initializedPromise = null;

async function getExpressApp() {
  if (!initializedPromise) {
    initializedPromise = (async () => {
      try {
        await connectDatabase();
      } catch (err) {
        console.warn(
          `Serverless MongoDB connection notice: ${err?.message || err}. Running with fallback storage.`
        );
      }
      const cms = createCmsApp({ disableStatic: true });
      await cms.ensureReady();
      return cms.app;
    })().catch((err) => {
      initializedPromise = null;
      throw err;
    });
  }
  return initializedPromise;
}

export default async function handler(req, res) {
  const app = await getExpressApp();
  return app(req, res);
}
