import { createReadStream } from 'node:fs';
import { createHash } from 'node:crypto';
import { pipeline } from 'node:stream/promises';
import { constants, access } from 'node:fs/promises'; 
import fs from 'node:fs';
import { resolvePath } from './utils.js';

export async function hash(args) {
    if (!args || args.length != 1) {
        console.error('Invalid input.');
        return; 
    }
    
    try {
        const filePath = resolvePath(args[0], process.cwd());
        try {
            await access(filePath, constants.F_OK);
            const sourceStat = await fs.promises.stat(filePath);
            if (!sourceStat.isFile()) {
                console.error('Invalid input');
                return;
            }
            const hash = createHash('sha256');
            await pipeline(createReadStream(filePath), hash);
            console.log(hash.digest('hex'));
        } catch {
            console.error('Operation failed'); 
            return; 
        }
    } catch (err) {
        console.error(`Error: ${err.message}`);
    }
};

