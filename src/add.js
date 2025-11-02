import { writeFile } from 'node:fs/promises';
import { resolvePath } from "./utils.js";

export async function add(args) {
  if (!args || args.length !== 1) {
    console.error('Invalid input.');
    return;
  }

  const filePath = resolvePath(args[0], process.cwd());
  try {
    await writeFile(filePath, '', { flag: 'wx' });
  } catch (err) {
    console.error('Operation failed.');
  }
}