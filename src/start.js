import os from 'node:os';

const homeDir = os.homedir();
let currDir = homeDir; 
process.chdir(currDir);
const args = process.argv.slice(2);
export let userName = '';

export function start() {
    for (const arg of args) {
    if (arg.startsWith('--username=')) {
        userName = arg.split('=')[1];
        break; 
    }
    }

    if (!userName) {
        console.error('Error: --username argument is required.');
        console.error('Start the app like: npm run start -- --username=your_username');
        process.exit(1);
    }

    console.log(`Welcome to the File Manager, ${userName}!`);
    console.log(`You are currently in ${currDir}`);
}




