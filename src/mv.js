import fs from 'node:fs';
import { cp } from './cp.js';
import { resolvePath } from './utils.js';


export async function mv(args) {
  if (!args || args.length !== 2) {
    console.error('Invalid input.');
    return;
  }

  const srcFilePath = resolvePath(args[0], process.cwd());

  try {
    // cp uses Readable and Writable streams
    await cp(args);
    await fs.promises.unlink(srcFilePath);
  } catch (err) {
    // cp() already prints the error
  }
}
