import test from 'node:test';
import assert from 'node:assert/strict';
import { ChildProcess, spawn } from 'node:child_process';
import { existsSync, mkdirSync, rmSync } from 'node:fs';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import os from 'node:os';
import path from 'node:path';
import type express from 'express';
import { connectDatabase, disconnectDatabase, isMongoConnected } from './config/db.js';
import { createCmsApp } from './app.js';

const MONGOD_BIN = 'C:\\Program Files\\MongoDB\\Server\\8.3\\bin\\mongod.exe';

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function startTempMongod(
  port: number,
  dbPath: string
): Promise<{ proc: ChildProcess; uri: string } | null> {
  if (!existsSync(MONGOD_BIN)) return null;
  mkdirSync(dbPath, { recursive: true });
  const proc = spawn(
    MONGOD_BIN,
    ['--port', String(port), '--dbpath', dbPath, '--bind_ip', '127.0.0.1'],
    { stdio: 'ignore' }
  );

  const uri = `mongodb://127.0.0.1:${port}/cms_integration_test`;
  for (let i = 0; i < 20; i += 1) {
    try {
      await connectDatabase(uri);
      return { proc, uri };
    } catch {
      await wait(300);
    }
  }

  proc.kill();
  return null;
}

function listenApp(app: express.Application): Promise<{ server: http.Server; baseUrl: string }> {
  return new Promise((resolve) => {
    const server = http.createServer(app);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address() as AddressInfo;
      resolve({
        server,
        baseUrl: `http://127.0.0.1:${addr.port}`,
      });
    });
  });
}

test('Portfolio CMS MongoDB CRUD, auth protection, uploads, draft/publish & restart persistence', async (t) => {
  const tmpDir = path.join(os.tmpdir(), `cms-test-${Date.now()}`);
  const mongoDbPath = path.join(tmpDir, 'db');
  const dataDir = path.join(tmpDir, 'data');
  const uploadDir = path.join(tmpDir, 'uploads');

  process.env.ADMIN_EMAIL = 'admin@test.local';
  process.env.ADMIN_USERNAME = 'admin';
  process.env.ADMIN_PASSWORD = 'test-password-123';
  process.env.SESSION_SECRET = 'test-session-secret';

  const startedMongo = await startTempMongod(27029, mongoDbPath);
  if (!startedMongo) {
    t.skip('Local mongod binary unavailable or blocked in this environment');
    rmSync(tmpDir, { recursive: true, force: true });
    return;
  }

  try {
    assert.equal(isMongoConnected(), true, 'Expected Mongoose to be connected to MongoDB');

    // Instance 1
    const cms1 = createCmsApp({ dataDir, uploadDir, disableStatic: true });
    await cms1.ensureReady();
    const { server: srv1, baseUrl: url1 } = await listenApp(cms1.app as unknown as express.Application);

    try {
      // 1. Admin routes require authentication
      assert.equal((await fetch(`${url1}/api/admin/projects`)).status, 401);
      assert.equal((await fetch(`${url1}/api/admin/contact`)).status, 401);
      assert.equal((await fetch(`${url1}/api/admin/upload`, { method: 'POST' })).status, 401);

      // 2. Public endpoint works & sets no-store cache headers
      const pubRes1 = await fetch(`${url1}/api/portfolio`);
      assert.equal(pubRes1.status, 200);
      assert.match(pubRes1.headers.get('cache-control') || '', /no-store/);
      const pubData1 = (await pubRes1.json()) as { publishedVersion?: number };
      const v1 = Number(pubData1.publishedVersion || 1);

      // 3. Sign in with valid email + credentials
      const loginRes = await fetch(`${url1}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'admin@test.local', password: 'test-password-123' }),
      });
      assert.equal(loginRes.status, 200);
      const cookie = (loginRes.headers.get('set-cookie') || '').split(';')[0];
      assert.ok(cookie.length > 0, 'Expected session cookie');

      // 4. Create & update project + reorder via granular CRUD API
      const createProjRes = await fetch(`${url1}/api/admin/projects`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookie },
        body: JSON.stringify({
          id: 'cms-test-project',
          title: 'CMS Integration Project',
          tagline: 'MongoDB verified',
          featured: true,
          visible: true,
        }),
      });
      assert.equal(createProjRes.status, 201);

      const updateProjRes = await fetch(`${url1}/api/admin/projects/cms-test-project`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Cookie: cookie },
        body: JSON.stringify({ title: 'CMS Integration Project Updated' }),
      });
      assert.equal(updateProjRes.status, 200);

      // 5. CRUD checks on Certificates, Skills, Services, Experience, Education, Navigation
      const certCreate = await fetch(`${url1}/api/admin/certificates`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Cookie: cookie },
        body: JSON.stringify({ id: 'temp-cert', title: 'Temp Cert' }),
      });
      assert.equal(certCreate.status, 201);
      assert.equal(
        (await fetch(`${url1}/api/admin/certificates/temp-cert`, { method: 'DELETE', headers: { Cookie: cookie } })).status,
        200
      );

      for (const [route, payload] of [
        ['skills', { id: 'skill-mongo-test', name: 'GraphQL Test', category: 'FULL_STACK' }],
        ['services', { id: 'srv-mongo-test', number: '99', title: 'API Audit' }],
        ['experience', { id: 'exp-mongo-test', company: 'Acme Corp', position: 'Full-Stack Dev' }],
        ['education', { id: 'edu-mongo-test', degree: 'B.Tech', institution: 'Test Institute' }],
        ['navigation', { id: 'nav-mongo-test', number: '10', label: 'Blog' }],
      ] as const) {
        const created = await fetch(`${url1}/api/admin/${route}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Cookie: cookie },
          body: JSON.stringify(payload),
        });
        assert.equal(created.status, 201, `Expected 201 creating ${route}`);
        const deleted = await fetch(`${url1}/api/admin/${route}/${payload.id}`, {
          method: 'DELETE',
          headers: { Cookie: cookie },
        });
        assert.equal(deleted.status, 200, `Expected 200 deleting ${route}`);
      }

      // 6. Upload PNG image & PDF document and verify Media DB & deletion
      const pngForm = new FormData();
      pngForm.append('file', new Blob([Buffer.from('89504e470d0a1a0a', 'hex')], { type: 'image/png' }), 'test-avatar.png');
      pngForm.append('category', 'profile');
      const pngRes = await fetch(`${url1}/api/admin/upload`, {
        method: 'POST',
        headers: { Cookie: cookie },
        body: pngForm,
      });
      assert.equal(pngRes.status, 200);
      const pngJson = (await pngRes.json()) as { asset: { id: string; type: string; url: string } };
      assert.equal(pngJson.asset.type, 'image');

      const pdfForm = new FormData();
      pdfForm.append('file', new Blob([Buffer.from('%PDF-1.4\n%test', 'utf8')], { type: 'application/pdf' }), 'cert.pdf');
      pdfForm.append('category', 'certificates');
      const pdfRes = await fetch(`${url1}/api/admin/upload`, {
        method: 'POST',
        headers: { Cookie: cookie },
        body: pdfForm,
      });
      assert.equal(pdfRes.status, 200);
      const pdfJson = (await pdfRes.json()) as {
        asset: { id: string; type: string; resourceType: string; url: string; storageProvider: string };
      };
      assert.equal(pdfJson.asset.type, 'pdf');
      assert.equal(pdfJson.asset.resourceType, 'raw');
      assert.equal(pdfJson.asset.storageProvider, 'mongodb');
      assert.match(pdfJson.asset.url, /^\/api\/media\/file\//);

      const servedPdfRes = await fetch(`${url1}${pdfJson.asset.url}`);
      assert.equal(servedPdfRes.status, 200);
      assert.match(servedPdfRes.headers.get('content-type') || '', /application\/pdf/);
      assert.match(servedPdfRes.headers.get('content-disposition') || '', /^inline;/);
      assert.equal(await servedPdfRes.text(), '%PDF-1.4\n%test');

      assert.equal(
        (await fetch(`${url1}/api/admin/media/${pngJson.asset.id}`, { method: 'DELETE', headers: { Cookie: cookie } })).status,
        200
      );
      assert.equal(
        (await fetch(`${url1}/api/admin/media/${pdfJson.asset.id}`, { method: 'DELETE', headers: { Cookie: cookie } })).status,
        200
      );

      // Verify draft change does NOT leak into public /api/projects before publish
      const pubProjectsBefore = (await (await fetch(`${url1}/api/projects`)).json()) as {
        items: Array<{ id: string }>;
      };
      assert.equal(
        pubProjectsBefore.items.some((p) => p.id === 'cms-test-project'),
        false,
        'Unpublished draft should not appear publicly before publish'
      );

      // 7. Update SiteSettings, Profile, and ContactSettings via dedicated CRUD APIs
      assert.equal(
        (
          await fetch(`${url1}/api/admin/settings`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', Cookie: cookie },
            body: JSON.stringify({ colorMode: 'dark', primaryColor: '#22c55e' }),
          })
        ).status,
        200
      );

      assert.equal(
        (
          await fetch(`${url1}/api/admin/profile`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', Cookie: cookie },
            body: JSON.stringify({ personalInfo: { heroName: 'Vicky CMS Verified' } }),
          })
        ).status,
        200
      );

      assert.equal(
        (
          await fetch(`${url1}/api/admin/contact`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', Cookie: cookie },
            body: JSON.stringify({ personalEmail: 'cms-verified@example.com' }),
          })
        ).status,
        200
      );

      // 8. Publish changes
      const publishRes = await fetch(`${url1}/api/admin/publish`, {
        method: 'POST',
        headers: { Cookie: cookie },
      });
      assert.equal(publishRes.status, 200);
      const pubJson = (await publishRes.json()) as { publishedVersion: number };
      assert.equal(pubJson.publishedVersion, v1 + 1);

      // Verify public endpoints now reflect published changes & incremented version
      const pubRes2 = await fetch(`${url1}/api/portfolio`);
      const pubData2 = (await pubRes2.json()) as {
        publishedVersion: number;
        uiSettings: { primaryColor: string };
        personalInfo: { heroName: string };
        contact: { personalEmail: string };
        projects: Array<{ id: string; title: string }>;
      };
      assert.equal(pubData2.publishedVersion, v1 + 1);
      assert.equal(pubData2.uiSettings.primaryColor, '#22c55e');
      assert.equal(pubData2.personalInfo.heroName, 'Vicky CMS Verified');
      assert.equal(pubData2.contact.personalEmail, 'cms-verified@example.com');
      assert.equal(
        pubData2.projects.find((p) => p.id === 'cms-test-project')?.title,
        'CMS Integration Project Updated'
      );
    } finally {
      await new Promise((r) => srv1.close(() => r(undefined)));
    }

    // 9. Simulate full backend restart: disconnect, reconnect to MongoDB & verify persistence
    await disconnectDatabase();
    await connectDatabase(startedMongo.uri);

    const cms2 = createCmsApp({ dataDir, uploadDir, disableStatic: true });
    await cms2.ensureReady();
    const { server: srv2, baseUrl: url2 } = await listenApp(cms2.app as unknown as express.Application);

    try {
      const pubAfterRestart = (await (await fetch(`${url2}/api/portfolio`)).json()) as {
        uiSettings: { primaryColor: string };
        personalInfo: { heroName: string };
        contact: { personalEmail: string };
        projects: Array<{ id: string }>;
      };
      assert.equal(pubAfterRestart.uiSettings.primaryColor, '#22c55e');
      assert.equal(pubAfterRestart.personalInfo.heroName, 'Vicky CMS Verified');
      assert.equal(pubAfterRestart.contact.personalEmail, 'cms-verified@example.com');
      assert.equal(
        pubAfterRestart.projects.some((p) => p.id === 'cms-test-project'),
        true,
        'Published project must persist in MongoDB across server restarts'
      );
    } finally {
      await new Promise((r) => srv2.close(() => r(undefined)));
    }
  } finally {
    await disconnectDatabase();
    await new Promise<void>((resolve) => {
      if (startedMongo.proc.exitCode !== null) {
        resolve();
        return;
      }
      const timer = setTimeout(resolve, 2500);
      startedMongo.proc.once('exit', () => {
        clearTimeout(timer);
        resolve();
      });
      startedMongo.proc.kill();
    });
    try {
      rmSync(tmpDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
    } catch {
      // Ignore Windows temp file lock cleanup race
    }
  }
});
