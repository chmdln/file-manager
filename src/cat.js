import path from 'node:path';
import fs from 'node:fs';
import { resolvePath } from './utils.js';

export async function cat(args) {
  if (!args || args.length === 0) {
    console.error('Error: You must specify a file path.');
    return;
  }

  // let inputPath = args.join(' ').trim();
  // inputPath = inputPath.replace(/^['"]|['"]$/g, '');
  // const filePath = path.resolve(process.cwd(), inputPath);
  const filePath = resolvePath(args.join(' '), process.cwd());

  try {
    const readableStream = fs.createReadStream(filePath, { encoding: 'utf-8' });

    readableStream.on('error', (err) => {
      console.error(`Error reading file: ${err.message}`);
    });

    readableStream.pipe(process.stdout);
    await new Promise((resolve) => readableStream.on('end', resolve));

  } catch (err) {
    console.error(`Error: ${err.message}`);
  }
}