import path from 'node:path';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { resolvePath } from './utils.js';

export async function cat(args) {
  if (!args || args.length === 0) {
    console.error('Invalid input.');
    return;
  }

  const filePath = resolvePath(args[0], process.cwd());
  try {
    const stats = await stat(filePath);
    if (!stats.isFile()) {
      console.error('Invalid input.');
      return;
    }
    const readableStream = createReadStream(filePath, { encoding: 'utf-8' });
    readableStream.pipe(process.stdout);
    await new Promise((resolve) => readableStream.on('end', resolve));

  } catch (err) {
    console.error('Operation failed.');
  }
}