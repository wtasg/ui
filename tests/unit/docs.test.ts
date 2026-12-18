import { describe, expect, it } from "vitest";
// @ts-expect-error - docs tooling is plain ESM JavaScript
import { loadPublicModules } from "../../scripts/lib/public-api.js";
// @ts-expect-error - docs tooling is plain ESM JavaScript
import { loadComponentProps } from "../../scripts/lib/props.js";

type ExtractedProp = {
    name: string;
    type: string;
    required: boolean;
    description: string;
};

type ExtractedComponent = {
    name: string;
    props: ExtractedProp[];
    inheritsDomAttributes: boolean;
};

describe("component prop extraction", () => {
    it("keeps branch-specific props from discriminated unions", () => {
        const propsByModule = loadComponentProps(loadPublicModules());
        const accordion = (propsByModule.get("Accordion") as ExtractedComponent[]).find(
            (component) => component.name === "Accordion",
        );

        expect(accordion).toBeDefined();
        if (!accordion) {
            throw new Error("Accordion props were not extracted");
        }

        const propsByName = new Map(
            accordion.props.map((prop) => [prop.name, prop]),
        );

        // `collapsible` only exists on AccordionSingleProps, so the shared
        // property list used to drop it entirely. It must appear as optional.
        expect(propsByName.get("collapsible")).toMatchObject({
            type: "boolean",
            required: false,
        });

        // `type` exists on every union branch and is required in all of them.
        expect(propsByName.get("type")).toMatchObject({
            type: '"multiple" | "single"',
            required: true,
        });
    });
});
