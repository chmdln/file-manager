import { resolvePath, safeStat } from './utils.js';

export async function cd(args) {
    if (args.length !== 1) {
        console.log('Invalid input');
        return; 
    }

    const target = resolvePath(args[0], process.cwd());
    const stat = await safeStat(target);
    if (!stat) {
        console.log('No such directory');
        return;
    }
    if (!stat.isDirectory()) {
        console.log('Not a directory');
        return;
    }
    process.chdir(target);
}