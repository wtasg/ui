import fs from "node:fs";
import path from "node:path";
import { DEFAULT_OUTPUT_DIR, renderMarkdownReport } from "./lib/report.js";
import { ROOT_DIR } from "./lib/metrics.js";

function parseArgs(argv) {
    const options = {
        inputPath: path.join(DEFAULT_OUTPUT_DIR, "latest.json"),
        outputPath: path.join(DEFAULT_OUTPUT_DIR, "report.md"),
        help: false,
    };

    for (let index = 0; index < argv.length; index += 1) {
        const arg = argv[index];
        if (arg === "--input") {
            const value = argv[index + 1];
            if (!value) {
                throw new Error("--input requires a JSON report path");
            }
            options.inputPath = path.resolve(ROOT_DIR, value);
            index += 1;
        } else if (arg === "--output") {
            const value = argv[index + 1];
            if (!value) {
                throw new Error("--output requires a Markdown output path");
            }
            options.outputPath = path.resolve(ROOT_DIR, value);
            index += 1;
        } else if (arg === "--help" || arg === "-h") {
            options.help = true;
        } else {
            throw new Error(`Unknown option: ${arg}`);
        }
    }

    return options;
}

function printHelp() {
    console.log(`Usage: node scripts/perf/report.js [options]

Options:
  --input <file>   JSON report to render (default: performance-report/latest.json)
  --output <file>  Markdown output path (default: performance-report/report.md)
  --help           Show this help
`);
}

try {
    const options = parseArgs(process.argv.slice(2));

    if (options.help) {
        printHelp();
        process.exit(0);
    }

    if (!fs.existsSync(options.inputPath)) {
        console.error(
            `No performance report found at ${path.relative(ROOT_DIR, options.inputPath)}. Run \`npm run perf:test:node\` or \`npm run perf:test\` first.`,
        );
        process.exit(1);
    }

    const report = JSON.parse(fs.readFileSync(options.inputPath, "utf-8"));
    fs.mkdirSync(path.dirname(options.outputPath), { recursive: true });
    fs.writeFileSync(options.outputPath, renderMarkdownReport(report), "utf-8");
    console.log(`Markdown report written to ${path.relative(ROOT_DIR, options.outputPath)}`);
} catch (error) {
    console.error(`Performance report failed: ${error.message}`);
    process.exitCode = 1;
}
