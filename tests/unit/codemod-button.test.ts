// @vitest-environment node
import { describe, expect, it } from "vitest";
// @ts-expect-error - codemod tooling is plain ESM JavaScript
import { transformButtonProps } from "../../scripts/codemod-button-props.js";

describe("Button legacy prop codemod", () => {
    it("maps legacy variant and radius props to priority and shape", () => {
        const input = `export function Example() {
    return (
        <Button variant="destructive" radius="full" size="lg" onClick={() => undefined}>
            Delete
        </Button>
    );
}
`;
        const output = transformButtonProps(input);

        expect(output).toContain('priority="danger"');
        expect(output).toContain('shape="round"');
        expect(output).toContain('size="lg"');
        expect(output).not.toContain("variant=");
        expect(output).not.toContain("radius=");
    });

    it("handles self-closing buttons, JSX expressions, and secondary wrappers", () => {
        const input = `const view = (
    <div>
        <Button variant={"minimal"} radius={"percent4"} />
        <ButtonLink href="/x" variant="outline" radius={"px4"} />
        <IconButton variant="glass" />
    </div>
);
`;
        const output = transformButtonProps(input);

        expect(output).toContain('priority={"secondary"}');
        expect(output).toContain('shape={"squircle"}');
        expect(output).toContain('priority="tertiary"');
        expect(output).toContain('shape={"rectangle"}');
        expect(output).toMatch(/IconButton priority="secondary"/);
    });

    it("handles namespaced member-expression tags such as UI.Button", () => {
        const input = `const view = (
    <div>
        <UI.Button variant="destructive" radius="full">Delete</UI.Button>
        <UI.ButtonLink variant="outline" radius="px4" />
        <UI.IconButton variant="glass" />
    </div>
);
`;
        const output = transformButtonProps(input);

        expect(output).toContain('<UI.Button priority="danger" shape="round">');
        expect(output).toContain('priority="tertiary"');
        expect(output).toContain('shape="rectangle"');
        expect(output).toMatch(/UI\.IconButton priority="secondary"/);
        expect(output).not.toContain("variant=");
        expect(output).not.toContain("radius=");
    });

    it("prefers existing priority and shape props over legacy aliases", () => {
        const input = `<Button priority="success" variant="destructive" shape="square" radius="full">Go</Button>;`;
        const output = transformButtonProps(input);

        expect(output).toContain('priority="success"');
        expect(output).toContain('shape="square"');
        expect(output).not.toContain("variant=");
        expect(output).not.toContain("radius=");
    });

    it("leaves non-button elements, modern props, and dynamic values unchanged", () => {
        const input = `const view = (
    <div>
        <button variant="destructive" radius="full">Native</button>
        <Button priority="primary" shape="round">Modern</Button>
        <Button variant={variant} radius={radius}>Dynamic</Button>
    </div>
);
`;
        expect(transformButtonProps(input)).toBe(input);
    });
});
