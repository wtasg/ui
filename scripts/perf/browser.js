import fs from "node:fs";
import net from "node:net";
import path from "node:path";
import { spawn } from "node:child_process";
import { chromium } from "@playwright/test";
import { ROOT_DIR, median, round } from "./lib/metrics.js";

export const BROWSER_SCENES = [
    {
        id: "button-primary",
        label: "Button / Primary",
        storyId: "primitives-button--primary",
    },
    {
        id: "contact-form",
        label: "ContactForm / Default",
        storyId: "forms-contact-form--default",
    },
    {
        id: "marketing-hero",
        label: "Marketing hero",
        storyId: "layouts-marketing-sections--hero",
    },
    {
        id: "dialog-open",
        label: "Dialog / Open interaction",
        storyId: "components-dialog--default",
        interaction: "dialog-open",
    },
];

function getFreePort() {
    return new Promise((resolve, reject) => {
        const server = net.createServer();
        server.once("error", reject);
        server.listen(0, "127.0.0.1", () => {
            const address = server.address();
            const port = typeof address === "object" && address ? address.port : null;
            server.close(() => {
                if (port === null) {
                    reject(
                        new Error(
                            "Unable to allocate a local port for the Storybook preview server",
                        ),
                    );
                    return;
                }
                resolve(port);
            });
        });
    });
}

async function waitForServer(url, attempts = 100) {
    for (let attempt = 0; attempt < attempts; attempt += 1) {
        try {
            const response = await fetch(url);
            if (response.ok) {
                return;
            }
        } catch {
            // Server has not started listening yet.
        }
        await new Promise((resolve) => setTimeout(resolve, 100));
    }

    throw new Error(`Timed out waiting for ${url}`);
}

async function startPreviewServer() {
    const port = await getFreePort();
    const child = spawn(process.execPath, ["scripts/serve-storybook.js"], {
        cwd: ROOT_DIR,
        env: {
            ...process.env,
            HOST: "127.0.0.1",
            PORT: String(port),
        },
        stdio: ["ignore", "pipe", "pipe"],
    });
    let output = "";
    child.stdout.on("data", (chunk) => {
        output += chunk.toString();
    });
    child.stderr.on("data", (chunk) => {
        output += chunk.toString();
    });

    try {
        await waitForServer(`http://127.0.0.1:${port}/iframe.html`);
    } catch (error) {
        child.kill("SIGTERM");
        throw new Error(`${error.message}${output ? `\n${output}` : ""}`);
    }

    return {
        baseUrl: `http://127.0.0.1:${port}`,
        async stop() {
            if (child.exitCode !== null) {
                return;
            }
            await new Promise((resolve) => {
                const timer = setTimeout(() => {
                    if (child.exitCode === null) {
                        child.kill("SIGKILL");
                    }
                    resolve();
                }, 2000);
                timer.unref?.();
                child.once("exit", () => {
                    clearTimeout(timer);
                    resolve();
                });
                child.kill("SIGTERM");
            });
        },
    };
}

async function collectRunMetrics(page, scene, baseUrl) {
    const start = performance.now();

    await page.goto(`${baseUrl}/iframe.html?id=${scene.storyId}&viewMode=story`, {
        waitUntil: "domcontentloaded",
    });
    await page.waitForFunction(
        () => {
            const root = document.querySelector("#storybook-root");
            return Boolean(root && root.children.length > 0);
        },
        null,
        { timeout: 30_000 },
    );
    const storyMountMs = performance.now() - start;

    await page.waitForLoadState("load");
    await page.evaluate(
        () =>
            new Promise((resolve) => {
                requestAnimationFrame(() => requestAnimationFrame(resolve));
            }),
    );

    let interactionMs = null;
    if (scene.interaction === "dialog-open") {
        const trigger = page.getByRole("button", { name: "Open dialog", exact: true });
        await trigger.waitFor({ state: "visible" });
        const interactionStart = performance.now();
        await trigger.click();
        await page.getByRole("dialog").waitFor({ state: "visible" });
        interactionMs = performance.now() - interactionStart;
    }

    const pageMetrics = await page.evaluate(() => {
        const navigation = performance.getEntriesByType("navigation")[0];
        const paints = Object.fromEntries(
            performance.getEntriesByType("paint").map((entry) => [entry.name, entry.startTime]),
        );
        const resources = performance.getEntriesByType("resource");

        return {
            domContentLoadedMs: navigation ? navigation.domContentLoadedEventEnd : null,
            loadMs: navigation ? navigation.loadEventEnd : null,
            firstPaintMs: paints["first-paint"] ?? null,
            firstContentfulPaintMs: paints["first-contentful-paint"] ?? null,
            domNodes: document.querySelectorAll("*").length,
            resourceCount: resources.length,
            transferBytes: resources.reduce((sum, entry) => sum + (entry.transferSize || 0), 0),
        };
    });

    return {
        storyMountMs: round(storyMountMs, 2),
        ...(scene.interaction
            ? { interactionMs: interactionMs === null ? null : round(interactionMs, 2) }
            : {}),
        ...Object.fromEntries(
            Object.entries(pageMetrics).map(([key, value]) => [
                key,
                typeof value === "number" ? round(value, 2) : value,
            ]),
        ),
    };
}

function aggregateRuns(scene, runs) {
    const keys = [...new Set(runs.flatMap((run) => Object.keys(run)))];
    const metrics = {};

    for (const key of keys) {
        const values = runs
            .map((run) => run[key])
            .filter((value) => typeof value === "number" && Number.isFinite(value));
        if (values.length > 0) {
            metrics[key] = round(median(values), 2);
        }
    }

    return {
        id: scene.id,
        label: scene.label,
        storyId: scene.storyId,
        samples: runs.length,
        metrics,
        runs,
    };
}

export async function collectBrowserMetrics({ samples = 3, scenes = BROWSER_SCENES } = {}) {
    const storybookIndex = path.join(ROOT_DIR, "storybook-static/index.html");

    if (!fs.existsSync(storybookIndex)) {
        throw new Error(
            "Missing storybook-static/index.html. Run `npm run build-storybook` before browser performance tests.",
        );
    }

    const server = await startPreviewServer();
    let browser;

    try {
        try {
            browser = await chromium.launch();
        } catch (error) {
            throw new Error(
                `Unable to launch Chromium for performance tests: ${error.message}. Run \`npx playwright install chromium\` locally.`,
            );
        }

        const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
        const results = [];

        try {
            for (const scene of scenes) {
                const runs = [];

                for (let sampleIndex = 0; sampleIndex < samples; sampleIndex += 1) {
                    const page = await context.newPage();
                    try {
                        const client = await context.newCDPSession(page);
                        await client.send("Network.enable");
                        await client.send("Network.setCacheDisabled", { cacheDisabled: true });
                        const run = await collectRunMetrics(page, scene, server.baseUrl);
                        runs.push(run);
                    } finally {
                        await page.close();
                    }
                }

                results.push(aggregateRuns(scene, runs));
            }
        } finally {
            await context.close();
        }

        return {
            samples,
            scenes: results,
        };
    } finally {
        if (browser) {
            await browser.close();
        }
        await server.stop();
    }
}
