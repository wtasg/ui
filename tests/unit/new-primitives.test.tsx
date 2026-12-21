import { fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Check } from "lucide-react";
import {
    Alert,
    AlertDescription,
    AlertTitle,
    Checkbox,
    Icon,
    Label,
    Popover,
    PopoverContent,
    PopoverTrigger,
    Progress,
    RadioGroup,
    RadioGroupItem,
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectSeparator,
    SelectTrigger,
    SelectValue,
    Skeleton,
    Slider,
    Spinner,
    Switch,
    ThemeProvider,
    useTheme,
} from "@repo/ui";

describe("new form and feedback primitives", () => {
    it("renders labels with optional required indicator", () => {
        const { rerender } = render(
            <Label htmlFor="field" required>
                Email
            </Label>,
        );

        const label = screen.getByText("Email");
        expect(label.getAttribute("for")).toBe("field");
        expect(label.textContent).toContain("*");

        rerender(<Label htmlFor="field">Email</Label>);
        expect(label.textContent).toBe("Email");
    });

    it("renders checkboxes with label, description, and indeterminate state", () => {
        render(
            <>
                <Checkbox
                    id="newsletter"
                    label="Newsletter"
                    description="Weekly product updates"
                    defaultChecked
                />
                <Checkbox
                    id="custom-checkbox"
                    label="Custom"
                    description="Custom description"
                    aria-describedby="external-help"
                />
                <Checkbox checked="indeterminate" onCheckedChange={() => undefined} />
                <Checkbox description="Standalone description" />
            </>,
        );

        const checkbox = screen.getByRole("checkbox", { name: "Newsletter" });
        expect(checkbox.getAttribute("aria-checked")).toBe("true");
        expect(checkbox.getAttribute("id")).toBe("newsletter");
        expect(checkbox.getAttribute("aria-describedby")).toBe("newsletter-description");
        expect(document.getElementById("newsletter-description")?.textContent).toBe(
            "Weekly product updates",
        );

        const custom = screen.getByRole("checkbox", { name: "Custom" });
        expect(custom.getAttribute("aria-describedby")).toBe(
            "external-help custom-checkbox-description",
        );

        const standaloneDescription = screen.getByText("Standalone description");
        const standaloneCheckbox = screen.getAllByRole("checkbox")[3];
        expect(standaloneCheckbox.getAttribute("aria-describedby")).toBe(standaloneDescription.id);
        expect(screen.getAllByRole("checkbox")).toHaveLength(4);
    });

    it("renders radio groups with labels and descriptions", () => {
        render(
            <RadioGroup defaultValue="one" onValueChange={vi.fn()}>
                <RadioGroupItem
                    value="one"
                    label="One"
                    description="First option"
                    aria-describedby="external-radio-help"
                />
                <RadioGroupItem value="two" />
                <RadioGroupItem id="three" value="three" description="Third option" />
            </RadioGroup>,
        );

        const group = screen.getByRole("radiogroup");
        const one = within(group).getByRole("radio", { name: "One" });
        expect(one).toBeTruthy();
        const oneDescription = screen.getByText("First option");
        expect(one.getAttribute("aria-describedby")).toBe(
            `external-radio-help ${oneDescription.id}`,
        );
        expect(oneDescription.id.endsWith("-description")).toBe(true);

        const three = document.getElementById("three") as HTMLElement;
        expect(three.getAttribute("aria-describedby")).toBe("three-description");
        expect(document.getElementById("three-description")?.textContent).toBe("Third option");
        expect(screen.getAllByRole("radio")).toHaveLength(3);
    });

    it("renders switches with labels and descriptions", () => {
        render(
            <>
                <Switch
                    id="dark-mode"
                    label="Dark mode"
                    description="Use dark colors"
                    aria-describedby="external-switch-help"
                />
                <Switch onCheckedChange={() => undefined} />
                <Switch description="Description only" />
            </>,
        );

        const toggle = screen.getByRole("switch", { name: "Dark mode" });
        expect(toggle.getAttribute("id")).toBe("dark-mode");
        expect(toggle.getAttribute("aria-describedby")).toBe(
            "external-switch-help dark-mode-description",
        );
        expect(document.getElementById("dark-mode-description")?.textContent).toBe(
            "Use dark colors",
        );
        const descriptionOnly = screen.getByText("Description only");
        const unlabelledToggle = screen.getAllByRole("switch")[2];
        expect(unlabelledToggle.getAttribute("aria-describedby")).toBe(descriptionOnly.id);
        expect(screen.getAllByRole("switch")).toHaveLength(3);
    });

    it("renders select components with groups, labels, and separators", () => {
        render(
            <Select defaultValue="design" open>
                <SelectTrigger aria-label="Team">
                    <SelectValue placeholder="Choose" />
                </SelectTrigger>
                <SelectContent position="item-aligned">
                    <SelectGroup>
                        <SelectLabel>Teams</SelectLabel>
                        <SelectItem value="design">Design</SelectItem>
                        <SelectItem value="engineering">Engineering</SelectItem>
                    </SelectGroup>
                    <SelectSeparator />
                </SelectContent>
            </Select>,
        );

        expect(screen.getByRole("listbox")).toBeTruthy();
        expect(screen.getAllByText("Design").length).toBeGreaterThan(0);
        expect(screen.getByText("Engineering")).toBeTruthy();
        expect(screen.getByText("Teams")).toBeTruthy();
    });

    it("renders labels and switches without descriptions", () => {
        render(
            <>
                <Checkbox label="Checkbox label only" />
                <RadioGroup>
                    <RadioGroupItem value="label-only" label="Radio label only" />
                </RadioGroup>
                <Switch label="Switch label only" />
            </>,
        );

        expect(screen.getByRole("checkbox", { name: "Checkbox label only" })).toBeTruthy();
        expect(screen.getByRole("radio", { name: "Radio label only" })).toBeTruthy();
        expect(screen.getByRole("switch", { name: "Switch label only" })).toBeTruthy();
        expect(document.querySelectorAll("p[id$='-description']")).toHaveLength(0);
    });

    it("renders select content with the default popper positioning", () => {
        render(
            <Select defaultValue="design" open>
                <SelectTrigger aria-label="Popper team">
                    <SelectValue placeholder="Choose" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="design">Design</SelectItem>
                </SelectContent>
            </Select>,
        );

        expect(screen.getByRole("listbox")).toBeTruthy();
        expect(screen.getAllByText("Design").length).toBeGreaterThan(0);
    });

    it("renders sliders with values, labels, and range support", () => {
        const onValueChange = vi.fn();
        const { rerender } = render(
            <Slider
                value={[40]}
                min={0}
                max={100}
                showValue
                formatValue={(value) => `${value}%`}
                onValueChange={onValueChange}
                aria-label="Volume"
                className="custom-slider"
            />,
        );

        expect(screen.getByRole("slider", { name: "Volume" })).toBeTruthy();
        expect(screen.getByText("40%")).toBeTruthy();
        expect(document.querySelector(".custom-slider")).toBeTruthy();
        expect(document.querySelector('[data-testid="slider-root"]')).toBeTruthy();

        fireEvent.keyDown(screen.getByRole("slider", { name: "Volume" }), { key: "ArrowRight" });
        expect(onValueChange).toHaveBeenCalledWith([41]);
        expect(screen.getByText("40%")).toBeTruthy();

        rerender(<Slider key="range" defaultValue={[20, 80]} showValue aria-label="Range" />);
        expect(screen.getByText("20 – 80")).toBeTruthy();
        expect(screen.getAllByRole("slider")).toHaveLength(2);

        rerender(
            <Slider key="plain" defaultValue={[30]} aria-label="Plain" className="plain-slider" />,
        );
        expect(screen.getByRole("slider")).toBeTruthy();
        expect(document.querySelector(".plain-slider")).toBeTruthy();
    });

    it("updates the displayed value for uncontrolled sliders", () => {
        const onValueChange = vi.fn();
        render(
            <Slider
                defaultValue={[40]}
                showValue
                formatValue={(current) => `${current}%`}
                onValueChange={onValueChange}
                aria-label="Uncontrolled volume"
            />,
        );

        const slider = screen.getByRole("slider", { name: "Uncontrolled volume" });
        expect(screen.getByText("40%")).toBeTruthy();
        fireEvent.keyDown(slider, { key: "ArrowRight" });
        expect(onValueChange).toHaveBeenCalledWith([41]);
        expect(screen.getByText("41%")).toBeTruthy();
    });

    it("renders progress bars with clamping and indeterminate state", () => {
        const { rerender } = render(<Progress value={50} max={100} indicatorClassName="bar" />);

        expect(screen.getByRole("progressbar")).toBeTruthy();
        const indicator = document.querySelector('[role="progressbar"] > div') as HTMLElement;
        expect(indicator.className).toContain("bar");
        expect(indicator.style.transform).toBe("translateX(-50%)");

        rerender(<Progress value={100} max={200} />);
        expect(indicator.style.transform).toBe("translateX(-50%)");

        rerender(<Progress value={150} max={100} />);
        expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBe("100");

        rerender(<Progress value={null} indicatorClassName="indeterminate" />);
        expect(screen.getByRole("progressbar").getAttribute("aria-valuenow")).toBeNull();
        const indeterminate = document.querySelector('[role="progressbar"] > div') as HTMLElement;
        expect(indeterminate.className).toContain("animate-progress-indeterminate");
        expect(indeterminate.className).toContain("indeterminate");
        expect(indeterminate.style.transform).toBe("");

        rerender(<Progress value={Number.NaN} />);
        const nonFinite = document.querySelector('[role="progressbar"] > div') as HTMLElement;
        expect(nonFinite.style.transform).toBe("translateX(-100%)");
    });

    it("renders skeletons, alerts, and spinners", () => {
        render(
            <>
                <Skeleton data-testid="skeleton" shape="text" />
                <Alert variant="warning">
                    <AlertTitle>Warning</AlertTitle>
                    <AlertDescription>Check your input.</AlertDescription>
                </Alert>
                <Spinner size="lg" label="Loading data" />
                <Spinner />
            </>,
        );

        expect(screen.getByTestId("skeleton").getAttribute("aria-hidden")).toBe("true");
        expect(screen.getByRole("alert")).toBeTruthy();
        expect(screen.getByText("Warning")).toBeTruthy();
        expect(screen.getByText("Check your input.")).toBeTruthy();
        expect(screen.getAllByRole("status")).toHaveLength(2);
        expect(screen.getByText("Loading")).toBeTruthy();
        expect(screen.getByText("Loading data")).toBeTruthy();
    });

    it("renders accessible icons as decorative or labelled images", () => {
        const { rerender } = render(<Icon icon={Check} data-testid="icon" />);
        expect(screen.getByTestId("icon").getAttribute("aria-hidden")).toBe("true");

        rerender(<Icon icon={Check} label="Saved" data-testid="icon" />);
        const labelled = screen.getByRole("img", { name: "Saved" });
        expect(labelled.getAttribute("aria-label")).toBe("Saved");
    });
});

function ThemeHarness() {
    const {
        theme,
        resolvedTheme,
        contrast,
        direction,
        setTheme,
        toggleTheme,
        setContrast,
        setDirection,
    } = useTheme();

    return (
        <div>
            <span data-testid="state">
                {theme}|{resolvedTheme}|{contrast}|{direction}
            </span>
            <button type="button" onClick={toggleTheme}>
                toggle
            </button>
            <button type="button" onClick={() => setTheme("light")}>
                light
            </button>
            <button type="button" onClick={() => setTheme("system")}>
                system
            </button>
            <button
                type="button"
                onClick={() => setContrast(contrast === "high" ? "normal" : "high")}
            >
                contrast
            </button>
            <button type="button" onClick={() => setDirection(direction === "rtl" ? "ltr" : "rtl")}>
                direction
            </button>
        </div>
    );
}

const originalMatchMedia = window.matchMedia;

describe("ThemeProvider", () => {
    afterEach(() => {
        window.matchMedia = originalMatchMedia;
    });

    it("supports uncontrolled theme, contrast, and direction changes", () => {
        window.matchMedia = vi.fn().mockImplementation((query: string) => ({
            matches: query.includes("dark"),
            media: query,
            onchange: null,
            addListener: vi.fn(),
            removeListener: vi.fn(),
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
            dispatchEvent: vi.fn(),
        })) as unknown as typeof window.matchMedia;

        render(
            <ThemeProvider data-testid="provider">
                <ThemeHarness />
            </ThemeProvider>,
        );

        const provider = screen.getByTestId("provider");
        expect(provider.getAttribute("data-theme")).toBe("dark");
        expect(provider.getAttribute("data-contrast")).toBe("normal");
        expect(provider.getAttribute("dir")).toBe("ltr");
        expect(screen.getByTestId("state").textContent).toBe("system|dark|normal|ltr");

        fireEvent.click(screen.getByText("toggle"));
        expect(screen.getByTestId("state").textContent).toBe("light|light|normal|ltr");

        fireEvent.click(screen.getByText("contrast"));
        expect(screen.getByTestId("state").textContent).toBe("light|light|high|ltr");

        fireEvent.click(screen.getByText("direction"));
        expect(screen.getByTestId("state").textContent).toBe("light|light|high|rtl");

        fireEvent.click(screen.getByText("system"));
        expect(screen.getByTestId("state").textContent).toBe("system|dark|high|rtl");
    });

    it("toggles from light to dark when the system resolves to light", () => {
        window.matchMedia = vi.fn().mockImplementation((query: string) => ({
            matches: false,
            media: query,
            onchange: null,
            addListener: vi.fn(),
            removeListener: vi.fn(),
            addEventListener: vi.fn(),
            removeEventListener: vi.fn(),
            dispatchEvent: vi.fn(),
        })) as unknown as typeof window.matchMedia;

        render(
            <ThemeProvider>
                <ThemeHarness />
            </ThemeProvider>,
        );

        expect(screen.getByTestId("state").textContent).toBe("system|light|normal|ltr");
        fireEvent.click(screen.getByText("toggle"));
        expect(screen.getByTestId("state").textContent).toBe("dark|dark|normal|ltr");
    });

    it("supports controlled props and change callbacks", () => {
        const onThemeChange = vi.fn();
        const onContrastChange = vi.fn();
        const onDirectionChange = vi.fn();

        const { rerender } = render(
            <ThemeProvider
                theme="dark"
                contrast="high"
                direction="rtl"
                onThemeChange={onThemeChange}
                onContrastChange={onContrastChange}
                onDirectionChange={onDirectionChange}
            >
                <ThemeHarness />
            </ThemeProvider>,
        );

        expect(screen.getByTestId("state").textContent).toBe("dark|dark|high|rtl");

        fireEvent.click(screen.getByText("contrast"));
        fireEvent.click(screen.getByText("direction"));
        expect(onContrastChange).toHaveBeenCalledWith("normal");
        expect(onDirectionChange).toHaveBeenCalledWith("ltr");

        rerender(
            <ThemeProvider
                theme="dark"
                contrast="normal"
                direction="ltr"
                onThemeChange={onThemeChange}
            >
                <ThemeHarness />
            </ThemeProvider>,
        );
        fireEvent.click(screen.getByText("toggle"));
        expect(onThemeChange).toHaveBeenCalledWith("light");
    });

    it("renders portalled overlays inside the themed portal host", () => {
        render(
            <ThemeProvider theme="dark" contrast="high" direction="rtl" data-testid="provider">
                <Popover open>
                    <PopoverTrigger>Open popover</PopoverTrigger>
                    <PopoverContent>
                        <span>Portalled content</span>
                    </PopoverContent>
                </Popover>
            </ThemeProvider>,
        );

        const provider = screen.getByTestId("provider");
        const portalHost = provider.querySelector("[data-ui-portal-container]");
        const content = screen.getByText("Portalled content");
        expect(portalHost).toBeTruthy();
        expect(portalHost?.contains(content)).toBe(true);
        expect(provider.contains(content)).toBe(true);
        expect(provider.getAttribute("dir")).toBe("rtl");
    });

    it("throws when useTheme is used outside a provider", () => {
        const spy = vi.spyOn(console, "error").mockImplementation(() => undefined);
        expect(() => render(<ThemeHarness />)).toThrow(
            "useTheme must be used within a ThemeProvider",
        );
        spy.mockRestore();
    });
});
