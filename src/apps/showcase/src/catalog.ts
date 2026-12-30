import * as React from "react";
import type { Catalog, Route, SearchIndex } from "./types";

let catalogPromise: Promise<Catalog> | null = null;
let cachedCatalog: Catalog | null = null;

let searchIndexPromise: Promise<SearchIndex> | null = null;
let cachedSearchIndex: SearchIndex | null = null;

export function loadCatalog(): Promise<Catalog> {
    if (cachedCatalog) {
        return Promise.resolve(cachedCatalog);
    }
    if (!catalogPromise) {
        catalogPromise = fetch(`${import.meta.env.BASE_URL}catalog.json`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`Failed to load catalog (${response.status})`);
                }
                return response.json() as Promise<Catalog>;
            })
            .then((data) => {
                cachedCatalog = data;
                return data;
            })
            .catch((error: unknown) => {
                catalogPromise = null;
                throw error;
            });
    }
    return catalogPromise;
}

export function useCatalog(enabled: boolean): { catalog: Catalog | null; error: string | null } {
    const [catalog, setCatalog] = React.useState<Catalog | null>(cachedCatalog);
    const [error, setError] = React.useState<string | null>(null);

    React.useEffect(() => {
        if (!enabled) {
            return;
        }
        if (cachedCatalog) {
            setCatalog(cachedCatalog);
            setError(null);
            return;
        }
        let cancelled = false;
        loadCatalog()
            .then((data) => {
                if (!cancelled) {
                    setCatalog(data);
                    setError(null);
                }
            })
            .catch((err: unknown) => {
                if (!cancelled) {
                    setError(err instanceof Error ? err.message : "Failed to load catalog.");
                }
            });
        return () => {
            cancelled = true;
        };
    }, [enabled]);

    return { catalog, error };
}

export function loadSearchIndex(): Promise<SearchIndex> {
    if (cachedSearchIndex) {
        return Promise.resolve(cachedSearchIndex);
    }
    if (!searchIndexPromise) {
        searchIndexPromise = fetch(`${import.meta.env.BASE_URL}api/v1/search-index.json`)
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`Failed to load search index (${response.status})`);
                }
                return response.json() as Promise<SearchIndex>;
            })
            .then((data) => {
                cachedSearchIndex = data;
                return data;
            })
            .catch((error: unknown) => {
                searchIndexPromise = null;
                throw error;
            });
    }
    return searchIndexPromise;
}

export function useSearchIndex(enabled: boolean): {
    index: SearchIndex | null;
    error: string | null;
} {
    const [index, setIndex] = React.useState<SearchIndex | null>(cachedSearchIndex);
    const [error, setError] = React.useState<string | null>(null);

    React.useEffect(() => {
        if (!enabled) {
            return;
        }
        if (cachedSearchIndex) {
            setIndex(cachedSearchIndex);
            setError(null);
            return;
        }
        let cancelled = false;
        loadSearchIndex()
            .then((data) => {
                if (!cancelled) {
                    setIndex(data);
                    setError(null);
                }
            })
            .catch((err: unknown) => {
                if (!cancelled) {
                    setError(err instanceof Error ? err.message : "Failed to load search index.");
                }
            });
        return () => {
            cancelled = true;
        };
    }, [enabled]);

    return { index, error };
}

export const storybookBaseUrl = import.meta.env.DEV
    ? "http://localhost:6006/"
    : `${import.meta.env.BASE_URL}storybook/`;

export function getStorybookUrl(storyId?: string | null): string {
    return storyId
        ? `${storybookBaseUrl}?path=/docs/${encodeURIComponent(storyId)}`
        : storybookBaseUrl;
}

export function getDocsGitHubUrl(docName: string): string {
    return `https://github.com/wtasg/ui/blob/main/docs/${encodeURIComponent(docName)}.md`;
}

export function getDocsApiUrl(docName: string): string {
    return `${import.meta.env.BASE_URL}api/v1/modules/${encodeURIComponent(docName)}.json`;
}

export function getDocsMarkdownUrl(docName: string): string {
    return import.meta.env.DEV
        ? getDocsGitHubUrl(docName)
        : `${import.meta.env.BASE_URL}docs/${encodeURIComponent(docName)}.md`;
}

function safeDecodeSegment(segment: string): string {
    try {
        return decodeURIComponent(segment);
    } catch {
        return segment;
    }
}

export function parseRoute(hash: string): Route {
    const raw = hash.replace(/^#\/?/, "");
    const [pathPart = "", queryPart = ""] = raw.split("?");
    const query = new URLSearchParams(queryPart).get("q") ?? "";
    const segments = pathPart
        .split("/")
        .filter(Boolean)
        .map((segment) => safeDecodeSegment(segment));

    if (segments[0] === "catalog") {
        return { page: "catalog", query };
    }
    if (segments[0] === "panels") {
        return { page: "panels" };
    }
    if (segments[0] === "features") {
        return { page: "features" };
    }
    if (segments[0] === "saas") {
        return { page: "saas" };
    }
    if (segments[0] === "billing") {
        return { page: "billing" };
    }
    if (segments[0] === "workspace") {
        return { page: "workspace" };
    }
    if (segments[0] === "app-shell") {
        return { page: "app-shell" };
    }
    if (segments[0] === "auth") {
        return { page: "auth" };
    }
    if (segments[0] === "colors") {
        return { page: "colors" };
    }
    if (segments[0] === "theme-studio") {
        const preset = new URLSearchParams(queryPart).get("preset")?.trim();
        return preset ? { page: "theme-studio", preset } : { page: "theme-studio" };
    }
    if (segments[0] === "category" && segments[1]) {
        return { page: "category", category: segments[1], query };
    }
    if (segments[0] === "component" && segments[1]) {
        return { page: "component", name: segments[1] };
    }
    return { page: "home" };
}

export function useHashRoute(): [Route, (hash: string, options?: { replace?: boolean }) => void] {
    const [route, setRoute] = React.useState<Route>(() => parseRoute(window.location.hash));

    React.useEffect(() => {
        const handleHashChange = () => setRoute(parseRoute(window.location.hash));
        window.addEventListener("hashchange", handleHashChange);
        return () => window.removeEventListener("hashchange", handleHashChange);
    }, []);

    const navigate = React.useCallback((hash: string, options?: { replace?: boolean }) => {
        if (options?.replace) {
            window.history.replaceState(null, "", hash);
        } else {
            window.location.hash = hash;
        }
        setRoute(parseRoute(hash));
    }, []);

    return [route, navigate];
}
