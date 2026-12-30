export type PropRow = {
    name: string;
    type: string;
    required: boolean;
    description: string;
};

export type ComponentPropTable = {
    name: string;
    props: PropRow[];
    inheritsDomAttributes: boolean;
};

export type CatalogExport = {
    name: string;
    kind: string;
    description: string | null;
};

export type CatalogType = {
    name: string;
    description: string | null;
};

export type CatalogModule = {
    key: string;
    docName: string;
    category: string;
    status: string;
    description: string;
    example: string | null;
    importPath?: string;
    categoryImportPath?: string;
    clientBoundary?: boolean;
    apiUrl?: string;
    docsUrl?: string;
    storybookUrl?: string | null;
    exports: CatalogExport[];
    types: CatalogType[];
    props: ComponentPropTable[];
    storyTitle: string | null;
    storyId: string | null;
    storyFile: string | null;
};

export type CategoryInfo = {
    id: string;
    label: string;
    description: string;
};

export type Catalog = {
    version: number;
    categories: CategoryInfo[];
    modules: CatalogModule[];
};

export type SearchIndexEntry = {
    docName: string;
    category: string;
    status: string;
    importPath: string;
    clientBoundary: boolean;
    keywords: string[];
    propNames: string[];
    summary: string;
    apiUrl: string;
    docsUrl: string;
    storybookUrl: string | null;
};

export type SearchIndex = {
    apiVersion: string;
    packageVersion: string;
    count: number;
    entries: SearchIndexEntry[];
};

export type Route =
    | { page: "home" }
    | { page: "catalog"; query: string }
    | { page: "category"; category: string; query: string }
    | { page: "component"; name: string }
    | { page: "panels" }
    | { page: "features" }
    | { page: "saas" }
    | { page: "billing" }
    | { page: "workspace" }
    | { page: "app-shell" }
    | { page: "auth" }
    | { page: "colors" }
    | { page: "theme-studio"; preset?: string };
