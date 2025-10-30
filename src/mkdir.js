import fs from 'node:fs';
import { resolvePath } from './utils.js';

export async function mkdir(args) {
  if (!args.length) {
    console.error('Error: Missing directory name.');
    return;
  }

  const dirPath = resolvePath(args[0], process.cwd());
  try {
    await fs.promises.mkdir(dirPath);
  } catch (err) {
    if (err.code === 'EEXIST') console.error('Error: Directory already exists.');
    else console.error(`Error: ${err.message}`);
  }
}
