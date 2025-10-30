import fs from 'node:fs';
import path from 'node:path';
import { resolvePath } from './utils.js';

export async function cp(args) {
  if (args.length < 2) {
    console.error('Error: Usage: cp path_to_file path_to_new_directory');
    return;
  }

  const srcFilePath = resolvePath(args[0], process.cwd());
  const destDir = resolvePath(args[1], process.cwd());

  try {
    const sourceStat = await fs.promises.stat(srcFilePath);
    if (!sourceStat.isFile()) {
      console.error('Error: Source must be a file.');
      return;
    }

    const destStat = await fs.promises.stat(destDir);
    if (!destStat.isDirectory()) {
      console.error('Error: Destination must be a directory.');
      return;
    }

    const fileName = path.basename(srcFilePath);
    const ext = path.extname(fileName);
    const base = path.basename(fileName, ext);

    let destPath = path.join(destDir, fileName);
    let counter = 1;

    while (true) {
      try {
        await fs.promises.access(destPath, fs.constants.F_OK);
        const newName =
          counter === 1
            ? `${base}-copy${ext}`
            : `${base}-copy(${counter})${ext}`;
        destPath = path.join(destDir, newName);
        counter++;
      } catch {
        break;
      }
    }

    const readable = fs.createReadStream(srcFilePath);
    const writable = fs.createWriteStream(destPath);

    await new Promise((resolve, reject) => {
      readable.pipe(writable);
      writable.on('finish', resolve);
      writable.on('error', reject);
      readable.on('error', reject);
    });

  } catch (err) {
    console.error(`Error: ${err.message}`);
  }
}
