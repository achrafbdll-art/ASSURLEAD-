import fs from 'fs';
import path from 'path';

let loaded = false;

/**
 * Loads server-side environment variables from `.env` and `.env.local` if present,
 * without overriding variables already injected by the hosting platform or Secrets manager.
 */
export function loadServerEnv() {
  if (loaded) return;
  loaded = true;

  const cwd = process.cwd();
  const envFiles = [
    path.join(cwd, '.env'),
    path.join(cwd, '.env.local'),
  ];

  for (const filePath of envFiles) {
    try {
      if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
        continue;
      }
      const raw = fs.readFileSync(filePath, 'utf8');
      for (const line of raw.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const eqIdx = trimmed.indexOf('=');
        if (eqIdx <= 0) continue;
        const key = trimmed.slice(0, eqIdx).trim();
        if (!/^[A-Z0-9_]+$/i.test(key)) continue;
        if (process.env[key] && process.env[key].trim() !== '') continue;
        let val = trimmed.slice(eqIdx + 1).trim();
        if (
          (val.startsWith('"') && val.endsWith('"')) ||
          (val.startsWith("'") && val.endsWith("'"))
        ) {
          val = val.slice(1, -1);
        }
        process.env[key] = val;
      }
    } catch {
      // Ignore unreadable local env files
    }
  }
}
