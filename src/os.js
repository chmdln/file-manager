import os from 'node:os';

export function osInfo(args) {
    if (!args || args.length !== 1) {
        console.error('Invalid input.\nAvailable options:');
        console.error('--EOL, --cpus, --homedir, --username, --architecture');
        return;
    }

    const option = args[0];

    if (option === '--EOL') {
        const eol = JSON.stringify(os.EOL);
        console.log(eol);
    } else if (option === '--cpus') {
        const cpus = os.cpus();
        console.log(`Total CPUs: ${cpus.length}`);
        cpus.forEach((cpu, index) => {
            const model = cpu.model.trim();
            const speedGHz = (cpu.speed / 1000).toFixed(2);
            console.log(`${index + 1}. ${model} — ${speedGHz} GHz`);
        });
    } else if (option === '--homedir') {
        console.log(`Home directory: ${os.homedir()}`);
    } else if (option === '--username') {
        console.log(`System user name: ${os.userInfo().username}`);
    } else if (option === '--architecture') {
        console.log(`CPU architecture: ${os.arch()}`);
    } else {
        console.error('Invalid input.\nAvailable options:');
        console.error('--EOL, --cpus, --homedir, --username, --architecture');
    }
}
