import fs from 'node:fs';
import { cp } from './cp.js';
import { resolvePath } from './utils.js';


export async function mv(args) {
  if (args.length < 2) {
    console.error('Error: Usage: mv path_to_file path_to_new_directory');
    return;
  }

  const srcFilePath = resolvePath(args[0], process.cwd());

  try {
    await cp(args);
    await fs.promises.unlink(srcFilePath);
  } catch (err) {
    console.error(`Error: ${err.message}`);
  }
}
