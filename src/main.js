import readline from 'node:readline';
import { start, userName } from './start.js';

start();

const rli = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: `>> `
});

rli.prompt();

rli.on('line', (userInput) => {
    const userInputTrimmed = userInput.trim();
    if (!userInputTrimmed) {
        rli.prompt();
        return;
    }

    const [command, ...args] = userInputTrimmed.split(' ');

    switch (command) {
        case 'exit':
            console.log(`Thank you for using File Manager, ${userName}, goodbye!`);
            rli.close();
            break;
    }
});