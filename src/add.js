import fs from 'node:fs';
import { resolvePath } from "./utils.js";

export async function add(args) {
  if (!args.length) {
    console.error('Error: Missing file name.');
    return;
  }

  const filePath = resolvePath(args[0], process.cwd());
  console.log('Creating file at:', filePath);

  try {
    await fs.promises.writeFile(filePath, '', { flag: 'wx' });
  } catch (err) {
    if (err.code === 'EEXIST') console.error('Error: File already exists.');
    else console.error(`Error: ${err.message}`);
  }
}