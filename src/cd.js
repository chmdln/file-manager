import { resolvePath, safeStat } from './utils.js';

export async function cd(args) {
    if (args.length !== 1) {
        console.error('Invalid input');
        return; 
    }

    const target = resolvePath(args[0], process.cwd());
    const stat = await safeStat(target);
    if (!stat) {
        console.error('Operation failed.');
        return;
    }
    if (!stat.isDirectory()) {
        console.log('Invalid input.');
        return;
    }
    process.chdir(target);
}