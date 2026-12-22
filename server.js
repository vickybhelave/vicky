import 'dotenv/config';
import { connectDatabase } from './server/config/db.js';
import { createCmsApp } from './server/app.js';

const PORT = Number(process.env.PORT || 3001);

async function startServer() {
  try {
    await connectDatabase();
  } catch (err) {
    console.warn(
      `Warning: MongoDB connection unavailable (${err?.message || err}). Falling back cleanly to local CMS storage until MongoDB is reachable.`
    );
  }

  const { app, ensureReady } = createCmsApp();
  await ensureReady();

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Portfolio CMS API running on http://localhost:${PORT}`);
  });
}

startServer();
