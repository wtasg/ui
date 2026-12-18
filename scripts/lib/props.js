import path from "node:path";
import ts from "typescript";
import { ROOT_DIR } from "./public-api.js";

const UI_TSCONFIG = path.join(ROOT_DIR, "src/packages/ui/tsconfig.json");
const REACT_TYPE_DECLARATION = /[\\/]node_modules[\\/]@types[\\/]react(?:-dom)?[\\/]/;
const TYPESCRIPT_LIB_DECLARATION = /[\\/]typescript[\\/]lib[\\/]lib\..*\.d\.ts$/;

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
    const program = ts.createProgram({
        rootNames: parsed.fileNames,
        options: { ...parsed.options, noEmit: true },
    });

    return program;
}

function isInheritedReactOrLibDeclaration(fileName) {
    return (
        REACT_TYPE_DECLARATION.test(fileName) ||
        TYPESCRIPT_LIB_DECLARATION.test(fileName)
    );
}

function normalizeText(value) {
    return value.replace(/\s+/g, " ").trim();
}

function extractExportProps(checker, exportSymbol, entry) {
    const resolvedSymbol =
        exportSymbol.flags & ts.SymbolFlags.Alias
            ? checker.getAliasedSymbol(exportSymbol)
            : exportSymbol;
    const declaration =
        resolvedSymbol.valueDeclaration ?? resolvedSymbol.declarations?.[0];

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

    for (const property of checker.getPropertiesOfType(propsType)) {
        if (property.name === "key" || property.name === "ref") {
            continue;
        }

        const propDeclaration = property.valueDeclaration ?? property.declarations?.[0];
        if (!propDeclaration) {
            continue;
        }

        const declarationFile = propDeclaration.getSourceFile().fileName;
        if (isInheritedReactOrLibDeclaration(declarationFile)) {
            inheritedDomAttributes += 1;
            continue;
        }

        const propertyType = checker.getTypeOfSymbolAtLocation(property, propDeclaration);
        const optional = Boolean(property.flags & ts.SymbolFlags.Optional);
        let typeText = normalizeText(checker.typeToString(propertyType));
        if (optional) {
            typeText = typeText.replace(/\s*\|\s*undefined$/, "");
        }
        const description = normalizeText(
            ts.displayPartsToString(property.getDocumentationComment(checker)),
        );

        props.push({
            name: property.name,
            type: typeText,
            required: !optional,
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
