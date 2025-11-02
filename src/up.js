import path from "path";
import process from "process";

export function goUp() {
    let currDir = process.cwd();
    const parDir = path.dirname(currDir);
    const rootDir = path.parse(process.cwd()).root;

    if (currDir == rootDir) {
        return; 
    }
    currDir = parDir;
    process.chdir(currDir);
}