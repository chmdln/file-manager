import path from "path";
import process from "process";
import os from "node:os";

export function goUp() {
    let currDir = process.cwd();
    const parDir = path.dirname(currDir);
    const rootDir = path.parse(process.cwd()).root;

    if (currDir == rootDir) {
        console.log(`The new dir is: ${currDir}`);
        return; 
    }

    currDir = parDir;
    process.chdir(currDir);
    console.log(`The new dir is: ${currDir}`);
}