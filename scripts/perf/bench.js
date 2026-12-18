import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import React from "react";
import { renderToString } from "react-dom/server";
import { ROOT_DIR, mean, median, round } from "./lib/metrics.js";

const VALID_FORM_DATA = Object.freeze({
    name: "Anubhav",
    email: "test@example.com",
    subject: "Support Request",
    message: "This is a long enough message for testing purposes.",
    consent: true,
});

export const MICROBENCHMARKS = [
    {
        id: "cn-merge",
        label: "cn() conditional merge",
        iterations: 100000,
        samples: 7,
        create(lib) {
            return () =>
                lib.cn("px-2 py-1", false && "hidden", "text-sm", ["px-4", { "font-bold": true }]);
        },
        verify(lib) {
            const result = lib.cn("px-2 py-1", false && "hidden", "text-sm", [
                "px-4",
                { "font-bold": true },
            ]);
            if (
                !result.includes("px-4") ||
                !result.includes("text-sm") ||
                !result.includes("font-bold") ||
                result.includes("px-2")
            ) {
                throw new Error(`cn() returned unexpected classes: ${result}`);
            }
        },
    },
    {
        id: "validate-contact-form",
        label: "validateContactForm() full validation",
        iterations: 100000,
        samples: 7,
        create(lib) {
            return () => lib.validateContactForm(VALID_FORM_DATA);
        },
        verify(lib) {
            const result = lib.validateContactForm(VALID_FORM_DATA);
            if (Object.values(result).some(Boolean)) {
                throw new Error(
                    `validateContactForm() returned unexpected errors: ${JSON.stringify(result)}`,
                );
            }
        },
    },
    {
        id: "button-variants",
        label: "buttonVariants() base classes",
        iterations: 100000,
        samples: 7,
        create(lib) {
            return () =>
                lib.buttonVariants({ shape: "rectangle", priority: "primary", size: "md" });
        },
        verify(lib) {
            const result = lib.buttonVariants({
                shape: "rectangle",
                priority: "primary",
                size: "md",
            });
            if (!result.includes("h-10") || !result.includes("bg-primary-600")) {
                throw new Error(`buttonVariants() returned unexpected classes: ${result}`);
            }
        },
    },
    {
        id: "button-variants-custom",
        label: "buttonVariants() with custom class",
        iterations: 50000,
        samples: 7,
        create(lib) {
            return () =>
                lib.buttonVariants({
                    shape: "rectangle",
                    priority: "primary",
                    size: "md",
                    className: "h-20 custom-class",
                });
        },
        verify(lib) {
            const result = lib.buttonVariants({
                shape: "rectangle",
                priority: "primary",
                size: "md",
                className: "h-20 custom-class",
            });
            if (
                !result.includes("h-20") ||
                !result.includes("custom-class") ||
                result.includes("h-10")
            ) {
                throw new Error(
                    `buttonVariants() did not merge custom classes correctly: ${result}`,
                );
            }
        },
    },
    {
        id: "ssr-button",
        label: "SSR render Button",
        iterations: 4000,
        samples: 7,
        create(lib) {
            const element = React.createElement(lib.Button, null, "Click me");
            return () => renderToString(element);
        },
        verify(lib) {
            const html = renderToString(React.createElement(lib.Button, null, "Click me"));
            if (!html.includes("<button") || !html.includes("Click me")) {
                throw new Error(`Button SSR output was unexpected: ${html.slice(0, 120)}`);
            }
        },
    },
    {
        id: "ssr-contact-form",
        label: "SSR render ContactForm",
        iterations: 1000,
        samples: 7,
        create(lib) {
            const element = React.createElement(lib.ContactForm, null);
            return () => renderToString(element);
        },
        verify(lib) {
            const html = renderToString(React.createElement(lib.ContactForm, null));
            if (
                !html.includes("<form") ||
                !/id="contact-[^"]*-email"/.test(html) ||
                !html.includes('name="email"')
            ) {
                throw new Error(`ContactForm SSR output was unexpected: ${html.slice(0, 120)}`);
            }
        },
    },
];

async function loadBuiltLibrary() {
    const distPath = path.join(ROOT_DIR, "dist/index.js");

    if (!fs.existsSync(distPath)) {
        throw new Error(
            "Missing dist/index.js. Run `npm run build` before running performance tests.",
        );
    }

    return import(pathToFileURL(distPath).href);
}

export function runBenchmark(definition, lib) {
    definition.verify(lib);
    const fn = definition.create(lib);
    const warmupIterations = Math.max(50, Math.floor(definition.iterations / 10));
    let sink;

    for (let i = 0; i < warmupIterations; i += 1) {
        sink = fn();
    }

    const sampleDurations = [];

    for (let sample = 0; sample < definition.samples; sample += 1) {
        const start = performance.now();
        for (let i = 0; i < definition.iterations; i += 1) {
            sink = fn();
        }
        sampleDurations.push(performance.now() - start);
    }

    if (sink === undefined) {
        throw new Error(`Benchmark ${definition.id} did not produce a result`);
    }

    const medianMs = median(sampleDurations);
    const meanMs = mean(sampleDurations);
    const msPerOp = medianMs / definition.iterations;

    return {
        id: definition.id,
        label: definition.label,
        iterations: definition.iterations,
        samples: definition.samples,
        medianMs: round(medianMs, 4),
        meanMs: round(meanMs, 4),
        minMs: round(Math.min(...sampleDurations), 4),
        maxMs: round(Math.max(...sampleDurations), 4),
        msPerOp: round(msPerOp, 6),
        opsPerSec: Math.round(definition.iterations / (medianMs / 1000)),
    };
}

export async function runMicrobenchmarks({ benchmarks = MICROBENCHMARKS } = {}) {
    const lib = await loadBuiltLibrary();
    return benchmarks.map((definition) => runBenchmark(definition, lib));
}
