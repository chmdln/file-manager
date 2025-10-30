import fs from 'node:fs';
import path from 'node:path';
import { resolvePath } from './utils.js';

export async function rn(args) {
  if (args.length < 2) {
    console.error('Error: Usage: rn path_to_file new_filename');
    return;
  }

  const srcPath = resolvePath(args[0], process.cwd());
  const newFileName = args[1].trim().replace(/^['"]|['"]$/g, '');
  const destPath = path.join(path.dirname(srcPath), newFileName);

  try {
    await fs.promises.rename(srcPath, destPath);
  } catch (err) {
    if (err.code === 'EEXIST') console.error('Error: File already exists.');
    else console.error(`Error: ${err.message}`);
  }
}