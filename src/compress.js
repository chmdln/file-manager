import fs from 'node:fs';
import zlib, { createBrotliCompress } from 'node:zlib';
import { pipeline } from 'node:stream/promises';
import path from 'node:path';
import { resolvePath } from './utils.js';

export async function compress(args) {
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

    const fileName = path.basename(srcPath); 
    destPath = path.join(destPath, `${fileName}.br`);
    const readStream = fs.createReadStream(srcPath);
    const writeStream = fs.createWriteStream(destPath);
    const brotli = createBrotliCompress({
      params: {
        [zlib.constants.BROTLI_PARAM_QUALITY]: 11, 
      },
    });
    await pipeline(readStream, brotli, writeStream);

  } catch (err) {
    console.error('Operation failed.');
    // console.error(err.message);
  }
}

