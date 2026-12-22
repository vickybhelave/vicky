import session from 'express-session';
import mongoose from 'mongoose';
import { isMongoConnected } from '../config/db.js';

const sessionSchema = new mongoose.Schema(
  {
    _id: { type: String, required: true },
    session: { type: String, required: true },
    expiresAt: { type: Date, required: true, index: { expires: 0 } },
  },
  { versionKey: false, collection: 'sessions' }
);

export const SessionModel =
  mongoose.models.Session || mongoose.model('Session', sessionSchema);

export class MongoSessionStore extends session.Store {
  constructor(options = {}) {
    super();
    this.ttlSeconds = options.ttlSeconds || 60 * 60 * 12;
    this.memoryFallback = new Map();
  }

  get(sid, callback) {
    if (!isMongoConnected()) {
      const item = this.memoryFallback.get(sid);
      if (!item || item.expiresAt <= Date.now()) {
        this.memoryFallback.delete(sid);
        return callback(null, null);
      }
      return callback(null, JSON.parse(item.session));
    }

    SessionModel.findById(sid)
      .lean()
      .then((doc) => {
        if (!doc || (doc.expiresAt && new Date(doc.expiresAt).getTime() <= Date.now())) {
          return callback(null, null);
        }
        return callback(null, JSON.parse(doc.session));
      })
      .catch((err) => callback(err));
  }

  set(sid, sess, callback) {
    const expiresAt =
      sess?.cookie?.expires
        ? new Date(sess.cookie.expires)
        : new Date(Date.now() + this.ttlSeconds * 1000);
    const serialized = JSON.stringify(sess);

    if (!isMongoConnected()) {
      this.memoryFallback.set(sid, { session: serialized, expiresAt: expiresAt.getTime() });
      return callback?.(null);
    }

    SessionModel.findByIdAndUpdate(
      sid,
      { _id: sid, session: serialized, expiresAt },
      { upsert: true, returnDocument: 'after' }
    )
      .then(() => callback?.(null))
      .catch((err) => callback?.(err));
  }

  destroy(sid, callback) {
    this.memoryFallback.delete(sid);
    if (!isMongoConnected()) {
      return callback?.(null);
    }
    SessionModel.findByIdAndDelete(sid)
      .then(() => callback?.(null))
      .catch((err) => callback?.(err));
  }

  touch(sid, sess, callback) {
    this.set(sid, sess, callback);
  }
}
