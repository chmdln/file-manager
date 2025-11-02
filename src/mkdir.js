import fs from 'node:fs';
import { resolvePath } from './utils.js';

export async function mkdir(args) {
  if (!args || args.length !== 1) {
    console.error('Invalid input.');
    return;
  }

  const dirPath = resolvePath(args[0], process.cwd());
  try {
    const stats = await fs.promises.stat(dirPath);
    if (stats.isDirectory()) {
      console.error('Operation failed.');
      return;
    } 
  } catch(err) {
    if (err.code === 'ENOENT') {
      try {
        await fs.promises.mkdir(dirPath, { recursive: false });
        return;
      } catch {
        console.error('Operation failed.');
        return;
      }
    }
    console.error('Operation failed.');
    return; 
  }
}

