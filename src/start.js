import os from 'node:os';

const homeDir = os.homedir();
let currDir = homeDir;
process.chdir(currDir);
const args = process.argv.slice(2);
export let userName = '';

export function start() {
    const usernameArg = args.find(arg => arg.startsWith('--username='));

    if (usernameArg) {
        const value = usernameArg.split('=')[1];
        userName = value || 'User'; 
    } else {
        console.error('Error: --username argument is required.');
        console.error('Start the app like: npm run start -- --username=your_username');
        process.exit(1);
    }

    console.log(`Welcome to the File Manager, ${userName}!`);
    console.log(`You are currently in ${currDir}`);
}




