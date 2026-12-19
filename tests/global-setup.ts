import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const npmCommand = process.platform === "win32" ? "npm.cmd" : "npm";

/**
 * Build the package once before tests so tsup output and package-export
 * assertions inspect fresh artifacts and tests never race a concurrent build.
 */
export default function setup() {
    try {
        execFileSync(npmCommand, ["run", "build:lib"], {
            cwd: rootDirectory,
            encoding: "utf8",
            stdio: ["ignore", "pipe", "pipe"],
        });
    } catch (error) {
        const details = [error?.message, error?.stdout, error?.stderr].filter(Boolean).join("\n");
        throw new Error(`Could not build the library before running tests.\n${details}`);
    }
}
