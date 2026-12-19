import * as React from "react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useMediaQuery } from "../../src/packages/ui/src/hooks/useMediaQuery";

function QueryProbe({ query }: { query: string }) {
    const matches = useMediaQuery(query);
    return React.createElement("span", { "data-testid": "matches" }, String(matches));
}

describe("useMediaQuery", () => {
    const matchMediaMock = vi.fn();

    beforeEach(() => {
        Object.defineProperty(window, "matchMedia", {
            writable: true,
            configurable: true,
            value: matchMediaMock,
        });
    });

    afterEach(() => {
        vi.restoreAllMocks();
        matchMediaMock.mockReset();
    });

    it("should return true if media query matches", () => {
        matchMediaMock.mockReturnValue({
            matches: true,
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
        });

        const { result } = renderHook(() => useMediaQuery("(min-width: 768px)"));
        expect(result.current).toBe(true);
    });

    it("should return false if media query does not match", () => {
        matchMediaMock.mockReturnValue({
            matches: false,
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
        });

        const { result } = renderHook(() => useMediaQuery("(min-width: 768px)"));
        expect(result.current).toBe(false);
    });

    it("should update value when media query changes", () => {
        let changeHandler: (e: { matches: boolean }) => void = () => {};

        matchMediaMock.mockReturnValue({
            matches: false,
            addEventListener: vi.fn((_event, handler) => {
                changeHandler = handler;
            }),
            removeEventListener: vi.fn(),
        });

        const { result } = renderHook(() => useMediaQuery("(min-width: 768px)"));
        expect(result.current).toBe(false);

        act(() => {
            changeHandler({ matches: true });
        });

        expect(result.current).toBe(true);
    });

    it("returns false during server rendering without accessing matchMedia", () => {
        matchMediaMock.mockImplementation(() => {
            throw new Error("matchMedia must not run during server rendering.");
        });

        const html = renderToString(
            React.createElement(QueryProbe, { query: "(min-width: 768px)" }),
        );

        expect(html).toContain("false");
        expect(matchMediaMock).not.toHaveBeenCalled();
    });

    it("hydrates server markup and updates after the media query effect runs", async () => {
        const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
        try {
            const addEventListener = vi.fn();
            const removeEventListener = vi.fn();
            matchMediaMock.mockReturnValue({
                matches: true,
                addEventListener,
                removeEventListener,
            });

            const serverHtml = renderToString(
                React.createElement(QueryProbe, { query: "(min-width: 768px)" }),
            );
            expect(serverHtml).toContain("false");

            const parsedServerHtml = new DOMParser().parseFromString(serverHtml, "text/html");
            const renderedServerNode = parsedServerHtml.body.firstElementChild;
            if (!renderedServerNode) {
                throw new Error("Expected the server render to produce an element.");
            }

            const container = document.createElement("div");
            container.appendChild(document.adoptNode(renderedServerNode));
            document.body.appendChild(container);

            let root: ReturnType<typeof hydrateRoot> | undefined;
            await act(async () => {
                root = hydrateRoot(
                    container,
                    React.createElement(QueryProbe, { query: "(min-width: 768px)" }),
                );
            });

            await waitFor(() => {
                expect(container.textContent).toBe("true");
            });
            expect(matchMediaMock).toHaveBeenCalledWith("(min-width: 768px)");
            expect(addEventListener).toHaveBeenCalledWith("change", expect.any(Function));
            expect(consoleError).not.toHaveBeenCalled();

            await act(async () => {
                root?.unmount();
            });
            expect(removeEventListener).toHaveBeenCalledWith("change", expect.any(Function));
            container.remove();
        } finally {
            consoleError.mockRestore();
        }
    });

    it("cleans up the previous listener and subscribes to the new query when the query changes", () => {
        const listeners: Array<{
            query: string;
            handler: (event: { matches: boolean }) => void;
            removed: boolean;
        }> = [];

        matchMediaMock.mockImplementation((query: string) => {
            const listener = {
                query,
                handler: () => {},
                removed: false,
            };
            listeners.push(listener);
            return {
                matches: query.includes("max-width"),
                addEventListener: vi.fn((_event, handler) => {
                    listener.handler = handler;
                }),
                removeEventListener: vi.fn((_event, handler) => {
                    if (handler === listener.handler) {
                        listener.removed = true;
                    }
                }),
            };
        });

        const { result, rerender, unmount } = renderHook(({ query }) => useMediaQuery(query), {
            initialProps: { query: "(min-width: 1024px)" },
        });
        expect(result.current).toBe(false);
        expect(listeners).toHaveLength(1);

        rerender({ query: "(max-width: 600px)" });
        expect(listeners).toHaveLength(2);
        expect(listeners[0]?.removed).toBe(true);
        expect(listeners[1]?.query).toBe("(max-width: 600px)");
        expect(result.current).toBe(true);

        act(() => {
            listeners[1]?.handler({ matches: false });
        });
        expect(result.current).toBe(false);

        unmount();
        expect(listeners[1]?.removed).toBe(true);
    });
});
