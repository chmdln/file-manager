import fs from 'node:fs';
import { resolvePath } from './utils.js';

export async function rm(args) {
  if (!args || args.length !== 1) {
    console.error('Invalid input.');
    return;
  }

  const filePath = resolvePath(args[0], process.cwd());

  try {
    const stat = await fs.promises.stat(filePath);
    if (!stat.isFile()) {
      console.error('Invalid input.');
      return;
    }
    await fs.promises.unlink(filePath);
  } catch (err) {
    console.error('Operation failed.');
  }
}
