import path from 'path';
import fsPromises from 'fs/promises';
import os from 'node:os';

export function resolvePath(p, currDir) {
    const homeDir = os.homedir();
    // Trim whitespace and quotes
    p = p.trim().replace(/^["']|["']$/g, '');
    // Handle empty path
    if (!p || p === '.') {
        return currDir;
    }
    // Expand Windows environment variables (e.g., %USERPROFILE%)
    if (process.platform === 'win32' && p.includes('%')) {
        p = p.replace(/%([^%]+)%/g, (_, envVar) => process.env[envVar] || _);
    }
    // Handle home directory (Unix-style)
    if (p === '~' || p === '~/') {
        return homeDir;
    }
    // Handle paths starting with ~/ or ~\ 
    if (p.startsWith('~/') || p.startsWith('~\\')) {
        return path.join(homeDir, p.slice(2));
    }
    // Handle absolute paths
    if (path.isAbsolute(p)) {
        return path.normalize(p);
    }
    // Handle relative paths
    return path.resolve(currDir, p);
}

export async function safeStat(p) {
  try {
    return await fsPromises.stat(p);
  } catch (e) {
    return null;
  }
}