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

function getConfiguredAdminIdentity() {
  const email = (process.env.ADMIN_EMAIL || 'vickybhelave25@navgurukul.org').trim().toLowerCase();
  const username = (process.env.ADMIN_USERNAME || email).trim();
  const defaultPassword = process.env.ADMIN_PASSWORD || 'admin123';
  return { email, username, defaultPassword };
}

export async function ensureAdminUser(authFilePath) {
  const { email, username, defaultPassword } = getConfiguredAdminIdentity();

  if (isMongoConnected()) {
    const existing = await AdminUser.findOne({
      $or: [{ email }, { username }],
    });
    if (existing) return existing;

    // If upgrading from legacy 'admin' account, replace/update when configured email matches
    const legacyAdmin = await AdminUser.findOne({ username: 'admin' });
    if (legacyAdmin && (email !== 'admin' || process.env.ADMIN_PASSWORD)) {
      legacyAdmin.email = email;
      legacyAdmin.username = username;
      legacyAdmin.passwordHash = hashPassword(defaultPassword);
      await legacyAdmin.save();
      return legacyAdmin;
    }

    let passwordHash = hashPassword(defaultPassword);
    if (authFilePath && existsSync(authFilePath)) {
      try {
        const legacy = JSON.parse(readFileSync(authFilePath, 'utf8'));
        if (
          legacy?.passwordHash &&
          (legacy?.email?.toLowerCase() === email || legacy?.username === username)
        ) {
          passwordHash = legacy.passwordHash;
        }
      } catch {
        // Ignore legacy read error
      }
    }

    return AdminUser.create({ username, email, passwordHash, role: 'admin' });
  }

  // Legacy file fallback if DB is temporarily disconnected
  mkdirSync(path.dirname(authFilePath), { recursive: true });
  if (existsSync(authFilePath)) {
    try {
      const parsed = JSON.parse(readFileSync(authFilePath, 'utf8'));
      if (
        parsed?.passwordHash &&
        (parsed?.email?.toLowerCase() === email || parsed?.username === username)
      ) {
        return parsed;
      }
    } catch {
      // Fall through to recreate
    }
  }

  const initialAuth = {
    username,
    email,
    passwordHash: hashPassword(defaultPassword),
    role: 'admin',
    updatedAt: new Date().toISOString(),
  };
  writeFileSync(authFilePath, JSON.stringify(initialAuth, null, 2), 'utf8');
  return initialAuth;
}

export async function verifyAdminLogin(identifier, password, authFilePath) {
  const trimmed = String(identifier || '').trim();
  const normalizedEmail = trimmed.toLowerCase();
  if (!trimmed || !password) return null;

  if (isMongoConnected()) {
    await ensureAdminUser(authFilePath);
    const user = await AdminUser.findOne({
      $or: [{ email: normalizedEmail }, { username: trimmed }],
    });
    if (!user || !verifyPassword(password, user.passwordHash)) return null;
    user.lastLoginAt = new Date();
    await user.save();
    return { username: user.username, email: user.email || user.username, role: user.role || 'admin' };
  }

  const fileAuth = await ensureAdminUser(authFilePath);
  const matchesId =
    normalizedEmail === String(fileAuth.email || '').toLowerCase() ||
    trimmed === fileAuth.username;
  if (matchesId && verifyPassword(password, fileAuth.passwordHash)) {
    return { username: fileAuth.username, email: fileAuth.email || fileAuth.username, role: 'admin' };
  }
  return null;
}

export async function updateAdminPassword(identifier, currentPassword, newPassword, authFilePath) {
  const trimmed = String(identifier || '').trim();
  const normalizedEmail = trimmed.toLowerCase();

  if (isMongoConnected()) {
    const user = await AdminUser.findOne({
      $or: [{ email: normalizedEmail }, { username: trimmed }],
    });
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
    email: fileAuth.email,
    passwordHash: hashPassword(newPassword),
    role: 'admin',
    updatedAt: new Date().toISOString(),
  };
  writeFileSync(authFilePath, JSON.stringify(nextAuth, null, 2), 'utf8');
  return { ok: true };
}
