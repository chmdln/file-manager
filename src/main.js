import readline from 'node:readline';
import os from 'node:os';

import { userName, start } from './start.js';
import { goUp } from './up.js';
import { cd } from './cd.js';
import { ls } from './ls.js';
import { cat } from './cat.js';
import { add } from './add.js';
import { mkdir } from './mkdir.js';
import { rn } from './rn.js';
import { cp } from './cp.js';
import { mv } from './mv.js';
import { rm } from './rm.js';
import { osInfo } from './os.js';
import { hash } from './hash.js';
import { compress } from './compress.js';
import { decompress } from './decompress.js';


start();

const rli = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: `>> `
});

rli.prompt();

rli.on('line', async (userInput) => {
    const userInputTrimmed = userInput.trim();
    if (!userInputTrimmed) {
        rli.prompt();
        return;
    }

    const [command, ...args] = userInputTrimmed.split(' ');

    if (command == 'up') {
        goUp();
    } else if (command == 'cd') {
        await cd(args); 
    } else if (command == 'ls') {
        await ls(process.cwd()); 
    } else if (command == 'cat') {
        await cat(args);
    } else if (command == 'add') {
        await add(args);
    } else if (command == 'mkdir') {
        await mkdir(args);
    } else if (command == 'rn') {
        await rn(args);
    } else if (command == 'cp') {
        await cp(args);
    } else if (command == 'mv') {
        await mv(args);
    } else if (command == 'rm') {
        await rm(args);
    } else if (command == 'os') {
        osInfo(args);
    } else if (command == 'hash') {
        await hash(args);
    } else if (command == 'compress') {
        await compress(args);
    } else if (command == 'decompress') {
        await decompress(args);
    } else if (command == '.exit') {  
        console.log(`Thank you for using File Manager, ${userName}, goodbye!`);
        rli.close();
        return; 
    } else {
        console.error('Invalid input.')
    }

    if (!rli.closed) {
        console.log(`You are currently in ${process.cwd()}`);
        rli.prompt();
    }

});

rli.on('SIGINT', () => {
  console.log(`Thank you for using File Manager, ${userName}, goodbye!`);
  rli.close();
  process.exit(0);
});



