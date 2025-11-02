import fs from 'node:fs';
import { createBrotliDecompress } from 'node:zlib';
import { pipeline } from 'node:stream/promises';
import path from 'node:path';
import { resolvePath } from './utils.js';

export async function decompress(args) {
  if (args.length < 2) {
    console.error('Invalid input.');
    return;
  }

  const srcPath = resolvePath(args[0], process.cwd());
  let destPath = resolvePath(args[1], process.cwd());

  try {
    await fs.promises.access(srcPath, fs.constants.F_OK);
    const srcStats = await fs.promises.stat(srcPath);
    if (!srcStats.isFile()) {
      console.error('Invalid input.');
      return;
    }

    await fs.promises.access(path.dirname(destPath), fs.constants.W_OK);
    const destStats = await fs.promises.stat(destPath);
    if (!destStats.isDirectory()) {
      console.error('Invalid input.');
      return;
    }

    const baseName = path.basename(srcPath, '.br');
    const destFilePath = path.join(destPath, baseName);
    const readStream = fs.createReadStream(srcPath);
    const writeStream = fs.createWriteStream(destFilePath);
    const brotli = createBrotliDecompress();
    await pipeline(readStream, brotli, writeStream);

  } catch (err) {
    console.error('Operation failed.');
  }
}
