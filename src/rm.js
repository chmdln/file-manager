import fs from 'node:fs';
import { resolvePath } from './utils.js';

export async function rm(args) {
  if (!args.length) {
    console.error('Error: Usage: rm path_to_file');
    return;
  }

  const filePath = resolvePath(args[0], process.cwd());

  try {
    const stat = await fs.promises.stat(filePath);
    if (!stat.isFile()) {
      console.error('Error: Path is not a file.');
      return;
    }
    await fs.promises.unlink(filePath);
  } catch (err) {
    if (err.code === 'ENOENT') {
      console.error('Error: File does not exist.');
    } else {
      console.error(`Error: ${err.message}`);
    }
  }
}
