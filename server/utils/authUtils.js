import { randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { AdminUser } from '../models/AdminUser.js';
import { isMongoConnected } from '../config/db.js';

export function hashPassword(password, salt = randomBytes(16).toString('hex')) {
  const hash = scryptSync(String(password), salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, keyHex] = storedHash.split(':');
  if (!salt || !keyHex) return false;
  try {
    const keyBuf = Buffer.from(keyHex, 'hex');
    const derived = scryptSync(String(password), salt, 64);
    if (keyBuf.length !== derived.length) return false;
    return timingSafeEqual(keyBuf, derived);
  } catch {
    return false;
  }
}

export async function ensureAdminUser(authFilePath) {
  const username = process.env.ADMIN_USERNAME || 'admin';
  const defaultPassword = process.env.ADMIN_PASSWORD || 'admin123';

  if (isMongoConnected()) {
    const existing = await AdminUser.findOne({ username });
    if (existing) return existing;

    // Migrate passwordHash from legacy auth.json if present
    let passwordHash = hashPassword(defaultPassword);
    if (authFilePath && existsSync(authFilePath)) {
      try {
        const legacy = JSON.parse(readFileSync(authFilePath, 'utf8'));
        if (legacy?.username === username && legacy?.passwordHash) {
          passwordHash = legacy.passwordHash;
        }
      } catch {
        // Ignore legacy read error
      }
    }

    return AdminUser.create({ username, passwordHash, role: 'admin' });
  }

  // Legacy file fallback if DB is temporarily disconnected
  mkdirSync(path.dirname(authFilePath), { recursive: true });
  if (existsSync(authFilePath)) {
    try {
      const parsed = JSON.parse(readFileSync(authFilePath, 'utf8'));
      if (parsed?.username && parsed?.passwordHash) return parsed;
    } catch {
      // Fall through to recreate
    }
  }
  const initialAuth = {
    username,
    passwordHash: hashPassword(defaultPassword),
    role: 'admin',
    updatedAt: new Date().toISOString(),
  };
  writeFileSync(authFilePath, JSON.stringify(initialAuth, null, 2), 'utf8');
  return initialAuth;
}

export async function verifyAdminLogin(username, password, authFilePath) {
  const trimmed = String(username || '').trim();
  if (!trimmed || !password) return null;

  if (isMongoConnected()) {
    await ensureAdminUser(authFilePath);
    const user = await AdminUser.findOne({ username: trimmed });
    if (!user || !verifyPassword(password, user.passwordHash)) return null;
    user.lastLoginAt = new Date();
    await user.save();
    return { username: user.username, role: user.role || 'admin' };
  }

  const fileAuth = await ensureAdminUser(authFilePath);
  if (trimmed === fileAuth.username && verifyPassword(password, fileAuth.passwordHash)) {
    return { username: fileAuth.username, role: 'admin' };
  }
  return null;
}

export async function updateAdminPassword(username, currentPassword, newPassword, authFilePath) {
  if (isMongoConnected()) {
    const user = await AdminUser.findOne({ username });
    if (!user || !verifyPassword(currentPassword, user.passwordHash)) {
      return { ok: false, error: 'Current password is incorrect.' };
    }
    user.passwordHash = hashPassword(newPassword);
    await user.save();
    return { ok: true };
  }

  const fileAuth = await ensureAdminUser(authFilePath);
  if (!verifyPassword(currentPassword, fileAuth.passwordHash)) {
    return { ok: false, error: 'Current password is incorrect.' };
  }
  const nextAuth = {
    username: fileAuth.username,
    passwordHash: hashPassword(newPassword),
    role: 'admin',
    updatedAt: new Date().toISOString(),
  };
  writeFileSync(authFilePath, JSON.stringify(nextAuth, null, 2), 'utf8');
  return { ok: true };
}
