import crypto from "node:crypto";

// Simple admin session using cookies and JWT-like tokens
// For production use a proper JWT library

export interface AdminSession {
  id: number;
  name: string;
  email: string;
  role: "superadmin" | "admin" | "manager";
}

const ADMIN_SESSION_KEY = "jp-admin-session";
const SESSION_DURATION = 8 * 60 * 60 * 1000; // 8 hours

// Server-side session store (in-memory for now, should use Redis/DB in production)
declare global {
  var __ADMIN_SESSIONS__: Map<string, { admin: AdminSession; expires: number }> | undefined;
}

function getSessionStore() {
  if (!globalThis.__ADMIN_SESSIONS__) {
    globalThis.__ADMIN_SESSIONS__ = new Map();
  }
  return globalThis.__ADMIN_SESSIONS__;
}

export function createAdminSession(admin: AdminSession): string {
  const token = generateToken();
  const store = getSessionStore();
  store.set(token, {
    admin,
    expires: Date.now() + SESSION_DURATION,
  });
  // Clean expired sessions
  for (const [k, v] of store.entries()) {
    if (v.expires < Date.now()) store.delete(k);
  }
  return token;
}

export function getAdminSession(token: string): AdminSession | null {
  if (!token) return null;
  const store = getSessionStore();
  const entry = store.get(token);
  if (!entry || entry.expires < Date.now()) {
    store.delete(token);
    return null;
  }
  return entry.admin;
}

export function deleteAdminSession(token: string): void {
  getSessionStore().delete(token);
}

function generateToken(): string {
  // Cryptographically secure 256-bit entropy token
  return `jpad_${crypto.randomBytes(32).toString("hex")}`;
}

export { ADMIN_SESSION_KEY };
