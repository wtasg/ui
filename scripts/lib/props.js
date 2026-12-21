import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import { ROOT_DIR } from "./public-api.js";

const UI_TSCONFIG = path.join(ROOT_DIR, "src/packages/ui/tsconfig.json");
const REACT_TYPE_DECLARATION = /[\\/]node_modules[\\/]@types[\\/]react(?:-dom)?[\\/]/;
const TYPESCRIPT_LIB_DECLARATION = /[\\/]typescript[\\/]lib[\\/]lib\..*\.d\.ts$/;

let cachedProgram = null;
let cachedProgramSignature = null;

function createProgramSignature(fileNames) {
    const paths = [UI_TSCONFIG, ...fileNames];
    return paths
        .map((filePath) => {
            try {
                const stat = fs.statSync(filePath);
                return `${filePath}:${stat.mtimeMs}:${stat.size}`;
            } catch {
                return `${filePath}:missing`;
            }
        })
        .join("|");
}

function loadProgram() {
    const configFile = ts.readConfigFile(UI_TSCONFIG, ts.sys.readFile);
    if (configFile.error) {
        throw new Error(ts.flattenDiagnosticMessageText(configFile.error.messageText, "\n"));
    }

    const parsed = ts.parseJsonConfigFileContent(
        configFile.config,
        ts.sys,
        path.dirname(UI_TSCONFIG),
    );
    const signature = createProgramSignature(parsed.fileNames);

    if (cachedProgram && cachedProgramSignature === signature) {
        return cachedProgram;
    }

    cachedProgram = ts.createProgram({
        rootNames: parsed.fileNames,
        options: { ...parsed.options, noEmit: true },
    });
    cachedProgramSignature = signature;

    return cachedProgram;
}

function isInheritedReactOrLibDeclaration(fileName) {
    return REACT_TYPE_DECLARATION.test(fileName) || TYPESCRIPT_LIB_DECLARATION.test(fileName);
}

function normalizeText(value) {
    return value.replace(/\s+/g, " ").trim();
}

function getPropertyDeclaration(property) {
    return property.valueDeclaration ?? property.declarations?.[0] ?? null;
}

function collectDirectProperties(checker, type) {
    const properties = new Map();

    for (const property of checker.getPropertiesOfType(type)) {
        if (!getPropertyDeclaration(property)) {
            continue;
        }

        properties.set(property.name, {
            property,
            required: !(property.flags & ts.SymbolFlags.Optional),
        });
    }

    return properties;
}

/**
 * Collect props across union and intersection constituents.
 *
 * `getPropertiesOfType` only returns properties shared by every union member.
 * Recursing into union branches keeps discriminated props such as Accordion's
 * `collapsible`, while marking props that only exist in some branches as
 * optional. Common props stay required only when every branch requires them.
 */
function collectTypeProperties(checker, type, seen = new Set()) {
    if (seen.has(type)) {
        return new Map();
    }
    seen.add(type);

    if (type.isUnion()) {
        const branches = type.types.map((constituent) =>
            collectTypeProperties(checker, constituent, new Set(seen)),
        );
        const commonProperties = new Map(
            checker.getPropertiesOfType(type).map((property) => [property.name, property]),
        );
        const merged = new Map();
        const names = new Set(branches.flatMap((branch) => [...branch.keys()]));

        for (const name of names) {
            const occurrences = branches
                .filter((branch) => branch.has(name))
                .map((branch) => branch.get(name));
            const property = commonProperties.get(name) ?? occurrences[0].property;
            const declaration = getPropertyDeclaration(property);
            if (!declaration) {
                continue;
            }

            merged.set(name, {
                property,
                required:
                    occurrences.length === branches.length &&
                    occurrences.every((occurrence) => occurrence.required),
            });
        }

        return merged;
    }

    if (type.isIntersection()) {
        const directProperties = new Map(
            checker.getPropertiesOfType(type).map((property) => [property.name, property]),
        );
        const merged = new Map();

        for (const constituent of type.types) {
            for (const [name, info] of collectTypeProperties(checker, constituent, new Set(seen))) {
                const existing = merged.get(name);
                const property = directProperties.get(name) ?? info.property;
                if (!getPropertyDeclaration(property)) {
                    continue;
                }

                merged.set(name, {
                    property,
                    required: (existing?.required ?? false) || info.required,
                });
            }
        }

        for (const [name, property] of directProperties) {
            if (!merged.has(name) && getPropertyDeclaration(property)) {
                merged.set(name, {
                    property,
                    required: !(property.flags & ts.SymbolFlags.Optional),
                });
            }
        }

        return merged;
    }

    return collectDirectProperties(checker, type);
}

function extractExportProps(checker, exportSymbol, entry) {
    const resolvedSymbol =
        exportSymbol.flags & ts.SymbolFlags.Alias
            ? checker.getAliasedSymbol(exportSymbol)
            : exportSymbol;
    const declaration = resolvedSymbol.valueDeclaration ?? resolvedSymbol.declarations?.[0];

    if (!declaration) {
        return null;
    }

    const componentType = checker.getTypeOfSymbolAtLocation(resolvedSymbol, declaration);
    const signature = componentType
        .getCallSignatures()
        .find((candidate) => candidate.getParameters().length > 0);

    if (!signature) {
        return null;
    }

    const propsParameter = signature.getParameters()[0];
    const propsType = checker.getTypeOfSymbolAtLocation(propsParameter, declaration);
    const props = [];
    let inheritedDomAttributes = 0;

    for (const [name, info] of collectTypeProperties(checker, propsType)) {
        if (name === "key" || name === "ref") {
            continue;
        }

        const property = info.property;
        const propDeclaration = getPropertyDeclaration(property);
        if (!propDeclaration) {
            continue;
        }

        const declarationFile = propDeclaration.getSourceFile().fileName;
        if (isInheritedReactOrLibDeclaration(declarationFile)) {
            inheritedDomAttributes += 1;
            continue;
        }

        const propertyType = checker.getTypeOfSymbolAtLocation(property, propDeclaration);
        let typeText = normalizeText(checker.typeToString(propertyType));
        if (!info.required) {
            typeText = typeText.replace(/\s*\|\s*undefined$/, "");
        }
        const description = normalizeText(
            ts.displayPartsToString(property.getDocumentationComment(checker)),
        );

        props.push({
            name,
            type: typeText,
            required: info.required,
            description,
        });
    }

    return {
        name: entry.name,
        props,
        inheritsDomAttributes: inheritedDomAttributes > 0,
    };
}

/**
 * Extract TypeScript-derived prop metadata for every exported component.
 * Returns a Map keyed by public module key.
 */
export function loadComponentProps(modules) {
    const program = loadProgram();
    const checker = program.getTypeChecker();
    const propsByModule = new Map();

    for (const moduleRecord of modules.values()) {
        const sourceFile = program.getSourceFile(moduleRecord.file);
        if (!sourceFile) {
            continue;
        }

        const moduleSymbol = checker.getSymbolAtLocation(sourceFile);
        if (!moduleSymbol) {
            continue;
        }

        const exportSymbols = new Map(
            checker.getExportsOfModule(moduleSymbol).map((symbol) => [symbol.name, symbol]),
        );
        const componentProps = [];

        for (const entry of moduleRecord.runtimeExports) {
            if (entry.kind !== "component") {
                continue;
            }

            const exportSymbol = exportSymbols.get(entry.name);
            if (!exportSymbol) {
                continue;
            }

            const extracted = extractExportProps(checker, exportSymbol, entry);
            if (extracted) {
                componentProps.push(extracted);
            }
        }

        propsByModule.set(moduleRecord.key, componentProps);
    }

    return propsByModule;
}
