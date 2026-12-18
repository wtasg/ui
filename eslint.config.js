import js from "@eslint/js";
import globals from "globals";
import react from "eslint-plugin-react";
import security from "eslint-plugin-security";
import noUnsanitized from "eslint-plugin-no-unsanitized";
import tseslint from "typescript-eslint";

export default [
    {
        ignores: [
            "coverage/**",
            "dist/**",
            "io/**",
            "node_modules/**",
            "performance-report/**",
            "playwright-report/**",
            "storybook-static/**",
            "test-results/**",
        ],
    },
    js.configs.recommended,
    {
        files: ["**/*.{js,mjs,cjs,ts,tsx}"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            globals: {
                ...globals.browser,
                ...globals.node,
            },
        },
        plugins: {
            security,
            "no-unsanitized": noUnsanitized,
        },
        rules: {
            "no-constant-binary-expression": "off",
            "no-eval": "error",
            "no-implied-eval": "error",
            "no-new-func": "error",
            "no-script-url": "error",
            "no-restricted-syntax": [
                "error",
                {
                    selector:
                        "AssignmentExpression > MemberExpression.left[property.name='innerHTML']",
                    message:
                        "Do not write to innerHTML; render with React or sanitize untrusted HTML explicitly.",
                },
                {
                    selector:
                        "AssignmentExpression > MemberExpression.left[property.name='outerHTML']",
                    message:
                        "Do not write to outerHTML; render with React or sanitize untrusted HTML explicitly.",
                },
                {
                    selector: "CallExpression[callee.name='eval']",
                    message: "Do not use eval; it executes untrusted strings as code.",
                },
                {
                    selector: "NewExpression[callee.name='Function']",
                    message: "Do not construct functions from strings.",
                },
            ],
            "security/detect-buffer-noassert": "error",
            "security/detect-child-process": "error",
            "security/detect-disable-mustache-escape": "error",
            "security/detect-eval-with-expression": "error",
            "security/detect-new-buffer": "error",
            "security/detect-non-literal-require": "error",
            "security/detect-object-injection": "off",
            "security/detect-non-literal-fs-filename": "off",
            "security/detect-non-literal-regexp": "off",
            "security/detect-possible-timing-attacks": "off",
            "security/detect-pseudoRandomBytes": "error",
            "security/detect-unsafe-regex": "error",
        },
    },
    {
        files: ["**/*.{ts,tsx}"],
        languageOptions: {
            parser: tseslint.parser,
            parserOptions: {
                ecmaFeatures: { jsx: true },
            },
        },
        plugins: {
            "@typescript-eslint": tseslint.plugin,
        },
        rules: {
            "no-undef": "off",
            "no-unused-vars": "off",
            "@typescript-eslint/no-unused-vars": [
                "error",
                { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
            ],
        },
    },
    {
        files: ["src/**/*.{ts,tsx}"],
        plugins: {
            react,
            "no-unsanitized": noUnsanitized,
        },
        settings: {
            react: {
                version: "detect",
            },
        },
        rules: {
            "react/no-danger": "error",
            "react/jsx-no-script-url": "error",
            "react/jsx-no-target-blank": [
                "error",
                {
                    allowReferrer: false,
                    warnOnSpreadAttributes: true,
                },
            ],
            "no-unsanitized/method": "error",
            "no-unsanitized/property": "error",
        },
    },
];
