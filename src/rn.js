import fs from 'node:fs';
import { access } from 'node:fs/promises';
import path from 'node:path';
import { resolvePath } from './utils.js';

export async function rn(args) {
  if (!args || args.length < 2) {
    console.error('Invalid input.');
    return;
  }

  const srcPath = resolvePath(args[0], process.cwd());
  const newFileName = args[1].trim().replace(/^['"]|['"]$/g, '');
  const destPath = path.join(path.dirname(srcPath), newFileName);

  try {
    await access(srcPath, fs.constants.F_OK);
    const stats = await fs.promises.stat(srcPath);
    if (!stats.isFile()) {
      console.error('Invalid input.');
      return;
    } 
    await fs.promises.rename(srcPath, destPath);
  } catch (err) {
    console.error('Operation failed.');
  }
}