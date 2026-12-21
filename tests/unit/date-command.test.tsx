import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Calendar, Combobox, CommandPalette, DatePicker } from "@repo/ui";
import {
    addMonths,
    formatDateLabel,
    isDateOutOfRange,
    isSameDay,
    startOfDay,
    startOfMonth,
} from "@repo/ui/components/Calendar";

describe("calendar helpers", () => {
    it("normalizes dates and compares days", () => {
        const date = new Date(2027, 0, 15, 10, 30);
        expect(startOfMonth(date)).toEqual(new Date(2027, 0, 1));
        expect(startOfDay(date)).toEqual(new Date(2027, 0, 15));
        expect(addMonths(date, 1)).toEqual(new Date(2027, 1, 1));
        expect(addMonths(date, -1)).toEqual(new Date(2026, 11, 1));
        expect(isSameDay(date, new Date(2027, 0, 15, 23))).toBe(true);
        expect(isSameDay(date, new Date(2027, 0, 16))).toBe(false);
    });

    it("checks date bounds and formats labels", () => {
        const min = new Date(2027, 0, 10);
        const max = new Date(2027, 0, 20);
        expect(isDateOutOfRange(new Date(2027, 0, 9), min, max)).toBe(true);
        expect(isDateOutOfRange(new Date(2027, 0, 21), min, max)).toBe(true);
        expect(isDateOutOfRange(new Date(2027, 0, 15), min, max)).toBe(false);
        expect(formatDateLabel(new Date(2027, 0, 15))).toContain("2027");
    });
});

describe("Calendar", () => {
    it("selects dates and navigates months", () => {
        const onChange = vi.fn();
        const onMonthChange = vi.fn();
        render(
            <Calendar
                defaultMonth={new Date(2027, 0, 1)}
                onChange={onChange}
                onMonthChange={onMonthChange}
            />,
        );

        expect(screen.getByRole("heading", { name: "January 2027" })).toBeTruthy();
        fireEvent.click(screen.getByRole("button", { name: "Next month" }));
        expect(screen.getByRole("heading", { name: "February 2027" })).toBeTruthy();
        expect(onMonthChange).toHaveBeenCalledWith(new Date(2027, 1, 1));

        fireEvent.click(screen.getByRole("button", { name: "Previous month" }));
        expect(screen.getByRole("heading", { name: "January 2027" })).toBeTruthy();

        const day = screen.getByRole("button", {
            name: formatDateLabel(new Date(2027, 0, 15)),
        });
        fireEvent.click(day);
        expect(onChange).toHaveBeenCalledWith(new Date(2027, 0, 15));
        expect(day.getAttribute("aria-pressed")).toBe("true");
    });

    it("supports controlled month, disabled bounds, and disabled weekends", () => {
        const onMonthChange = vi.fn();
        render(
            <Calendar
                month={new Date(2027, 1, 1)}
                value={new Date(2027, 1, 10)}
                onChange={vi.fn()}
                onMonthChange={onMonthChange}
                minDate={new Date(2027, 1, 5)}
                maxDate={new Date(2027, 1, 20)}
                disableWeekends
            />,
        );

        const beforeMin = screen.getByRole("button", {
            name: formatDateLabel(new Date(2027, 1, 4)),
        });
        expect((beforeMin as HTMLButtonElement).disabled).toBe(true);
        const afterMax = screen.getByRole("button", {
            name: formatDateLabel(new Date(2027, 1, 21)),
        });
        expect((afterMax as HTMLButtonElement).disabled).toBe(true);
        const weekend = screen.getByRole("button", {
            name: formatDateLabel(new Date(2027, 1, 6)),
        });
        expect((weekend as HTMLButtonElement).disabled).toBe(true);
        expect(
            (
                screen.getByRole("button", {
                    name: formatDateLabel(new Date(2027, 1, 10)),
                }) as HTMLButtonElement
            ).disabled,
        ).toBe(false);

        fireEvent.click(screen.getByRole("button", { name: "Next month" }));
        expect(onMonthChange).toHaveBeenCalledWith(new Date(2027, 2, 1));
        expect(screen.getByRole("heading", { name: "February 2027" })).toBeTruthy();

        fireEvent.click(
            screen.getByRole("button", { name: formatDateLabel(new Date(2027, 1, 10)) }),
        );
    });

    it("supports fully disabled calendars", () => {
        const onMonthChange = vi.fn();
        render(
            <Calendar defaultMonth={new Date(2027, 0, 1)} disabled onMonthChange={onMonthChange} />,
        );
        expect(
            (
                screen.getByRole("button", {
                    name: formatDateLabel(new Date(2027, 0, 15)),
                }) as HTMLButtonElement
            ).disabled,
        ).toBe(true);
        const previous = screen.getByRole("button", {
            name: "Previous month",
        }) as HTMLButtonElement;
        const next = screen.getByRole("button", { name: "Next month" }) as HTMLButtonElement;
        expect(previous.disabled).toBe(true);
        expect(next.disabled).toBe(true);
        fireEvent.click(previous);
        fireEvent.click(next);
        expect(onMonthChange).not.toHaveBeenCalled();
        expect(screen.getByRole("heading", { name: "January 2027" })).toBeTruthy();
    });
});

describe("DatePicker", () => {
    it("opens a calendar, selects a date, and clears it", () => {
        const onChange = vi.fn();
        render(
            <DatePicker
                label="Due date"
                defaultValue={new Date(2027, 0, 15)}
                onChange={onChange}
                minDate={new Date(2027, 0, 1)}
                maxDate={new Date(2027, 11, 31)}
            />,
        );

        const trigger = screen.getByRole("button", { name: "Due date" });
        expect(trigger.textContent).toContain("Jan 15, 2027");
        expect(screen.getByLabelText("Due date")).toBeTruthy();
        fireEvent.click(trigger);

        const day = screen.getByRole("button", {
            name: formatDateLabel(new Date(2027, 0, 20)),
        });
        fireEvent.click(day);
        expect(onChange).toHaveBeenCalledWith(new Date(2027, 0, 20));
        expect(screen.getByRole("button", { name: "Due date" }).textContent).toContain(
            "Jan 20, 2027",
        );

        fireEvent.click(screen.getByRole("button", { name: "Clear date" }));
        expect(onChange).toHaveBeenCalledWith(null);
        expect(screen.getByRole("button", { name: "Due date" }).textContent).toContain(
            "Pick a date",
        );
    });

    it("keeps controlled dates in sync with callbacks without mutating internal state", () => {
        const onChange = vi.fn();
        render(
            <DatePicker
                label="Controlled date"
                value={new Date(2027, 0, 15)}
                onChange={onChange}
            />,
        );

        fireEvent.click(screen.getByRole("button", { name: "Controlled date" }));
        fireEvent.click(
            screen.getByRole("button", { name: formatDateLabel(new Date(2027, 0, 20)) }),
        );
        expect(onChange).toHaveBeenCalledWith(new Date(2027, 0, 20));
        expect(screen.getByRole("button", { name: "Controlled date" }).textContent).toContain(
            "Jan 15, 2027",
        );

        fireEvent.click(screen.getByRole("button", { name: "Clear date" }));
        expect(onChange).toHaveBeenLastCalledWith(null);
        expect(screen.getByRole("button", { name: "Controlled date" }).textContent).toContain(
            "Jan 15, 2027",
        );
    });

    it("supports controlled values, custom formatting, and disabled state", () => {
        const onChange = vi.fn();
        const { rerender } = render(
            <DatePicker
                value={new Date(2027, 0, 10)}
                onChange={onChange}
                formatDate={(date) => `Custom ${date.getFullYear()}`}
                disabled
            />,
        );

        expect(screen.getByRole("button").textContent).toContain("Custom 2027");
        expect(screen.queryByRole("button", { name: "Clear date" })).toBeNull();
        expect((screen.getByRole("button") as HTMLButtonElement).disabled).toBe(true);

        rerender(
            <DatePicker
                value={null}
                placeholder="No date"
                label="Controlled"
                onChange={onChange}
                formatDate={(date) => `Custom ${date.getFullYear()}`}
            />,
        );
        expect(screen.getByLabelText("Controlled").textContent).toContain("No date");
    });
});

describe("Combobox", () => {
    const options = [
        { value: "design", label: "Design", description: "Product design" },
        { value: "engineering", label: "Engineering", description: "Platform" },
        { value: "support", label: "Support", disabled: true },
    ];

    it("filters options, selects with keyboard, and clears selection", () => {
        const onChange = vi.fn();
        const onInputChange = vi.fn();
        render(
            <Combobox
                options={options}
                id="team"
                name="team"
                allowClear
                placeholder="Choose team"
                defaultValue="design"
                onChange={onChange}
                onInputChange={onInputChange}
            />,
        );

        const input = screen.getByRole("combobox", { name: "Choose team" });
        expect(input.getAttribute("id")).toBe("team");
        expect((input as HTMLInputElement).value).toBe("Design");

        fireEvent.focus(input);
        expect(screen.getByRole("listbox")).toBeTruthy();

        fireEvent.change(input, { target: { value: "" } });
        fireEvent.keyDown(input, { key: "ArrowDown" });
        fireEvent.mouseDown(screen.getByRole("option", { name: /Engineering/ }));
        expect(screen.getByRole("option", { name: /Engineering/ })).toBeTruthy();
        fireEvent.keyDown(input, { key: "Enter" });
        expect(onChange).toHaveBeenCalledWith("engineering");

        fireEvent.click(screen.getByRole("button", { name: "Clear selection" }));
        expect(onChange).toHaveBeenCalledWith(null);
        expect((input as HTMLInputElement).value).toBe("");

        fireEvent.change(input, { target: { value: "zzz" } });
        expect(screen.getByText("No options found.")).toBeTruthy();

        fireEvent.keyDown(input, { key: "ArrowDown" });
        fireEvent.keyDown(input, { key: "ArrowUp" });
        fireEvent.keyDown(input, { key: "Enter" });
        fireEvent.keyDown(input, { key: "Tab" });
        fireEvent.keyDown(input, { key: "Escape" });
        expect(onInputChange).toHaveBeenCalled();
    });

    it("supports controlled input and clear callbacks, ArrowUp, and blur within the container", () => {
        const onChange = vi.fn();
        const onInputChange = vi.fn();
        render(
            <Combobox
                options={options}
                value="engineering"
                inputValue="eng"
                inputLabel="Controlled combo"
                allowClear
                onChange={onChange}
                onInputChange={onInputChange}
            />,
        );

        const input = screen.getByRole("combobox", { name: "Controlled combo" });
        fireEvent.focus(input);
        fireEvent.change(input, { target: { value: "des" } });
        expect(onInputChange).toHaveBeenLastCalledWith("des");
        expect((input as HTMLInputElement).value).toBe("eng");

        fireEvent.keyDown(input, { key: "ArrowUp" });
        expect(screen.getByRole("listbox")).toBeTruthy();

        fireEvent.blur(input, { relatedTarget: screen.getAllByRole("option")[0] });
        expect(screen.getByRole("listbox")).toBeTruthy();

        fireEvent.blur(input, { relatedTarget: document.body });
        expect(screen.queryByRole("listbox")).toBeNull();

        fireEvent.focus(input);
        fireEvent.click(screen.getByRole("button", { name: "Clear selection" }));
        expect(onChange).toHaveBeenLastCalledWith(null);
        expect((input as HTMLInputElement).value).toBe("eng");
    });

    it("supports controlled input, disabled options, blur closing, and empty options", () => {
        const onChange = vi.fn();
        const { rerender } = render(
            <Combobox
                options={options}
                value="support"
                inputValue=""
                inputLabel="Team member"
                onChange={onChange}
                onInputChange={vi.fn()}
                allowClear
            />,
        );

        const input = screen.getByRole("combobox", { name: "Team member" });
        fireEvent.focus(input);
        fireEvent.keyDown(input, { key: "ArrowDown" });
        fireEvent.click(screen.getByRole("option", { name: /Support/ }));
        expect(onChange).not.toHaveBeenCalled();

        fireEvent.mouseEnter(screen.getByRole("option", { name: /Engineering/ }));
        fireEvent.click(screen.getByRole("option", { name: /Engineering/ }));
        expect(onChange).toHaveBeenCalledWith("engineering");

        fireEvent.blur(input, { relatedTarget: document.body });
        expect(screen.queryByRole("listbox")).toBeNull();

        rerender(
            <Combobox options={[]} disabled placeholder="Disabled" data-testid="disabled-combo" />,
        );
        expect(screen.getByRole("combobox").hasAttribute("disabled")).toBe(true);
        expect(screen.getByTestId("disabled-combo")).toBeTruthy();
    });

    it("renders selected option label from defaultValue and closes on outside blur", () => {
        render(<Combobox options={options} defaultValue="engineering" allowClear={false} />);
        const input = screen.getByRole("combobox");
        expect((input as HTMLInputElement).value).toBe("Engineering");
        fireEvent.focus(input);
        expect(screen.getByRole("listbox")).toBeTruthy();
        fireEvent.blur(input, { relatedTarget: document.body });
        expect(screen.queryByRole("listbox")).toBeNull();
    });
});

describe("CommandPalette", () => {
    const items = [
        {
            id: "docs",
            label: "Open documentation",
            description: "Read the guides",
            group: "Navigate",
            keywords: ["help"],
            shortcut: "⌘D",
            icon: <span>D</span>,
            onSelect: vi.fn(),
        },
        {
            id: "new",
            label: "Create project",
            group: "Actions",
            onSelect: vi.fn(),
        },
        {
            id: "archived",
            label: "Archived workspace",
            group: "Actions",
            disabled: true,
            onSelect: vi.fn(),
        },
    ];

    it("filters items and handles keyboard navigation and selection", () => {
        const onOpenChange = vi.fn();
        const onQueryChange = vi.fn();
        render(
            <CommandPalette
                items={items}
                defaultOpen
                onOpenChange={onOpenChange}
                onQueryChange={onQueryChange}
            />,
        );

        const input = screen.getByRole("combobox", { name: "Command palette" });
        expect(screen.getByRole("option", { name: /Open documentation/ })).toBeTruthy();
        expect(screen.getByText("Navigate")).toBeTruthy();
        expect(screen.getByText("⌘D")).toBeTruthy();

        fireEvent.change(input, { target: { value: "archived" } });
        expect(screen.getByText("Archived workspace")).toBeTruthy();
        fireEvent.click(screen.getByRole("option", { name: /Archived workspace/ }));
        expect(items[2].onSelect).not.toHaveBeenCalled();
        fireEvent.keyDown(input, { key: "Enter" });
        expect(items[2].onSelect).not.toHaveBeenCalled();

        fireEvent.change(input, { target: { value: "nothing" } });
        expect(screen.getByText("No results found.")).toBeTruthy();
        fireEvent.keyDown(input, { key: "ArrowDown" });
        fireEvent.keyDown(input, { key: "ArrowUp" });
        fireEvent.keyDown(input, { key: "Enter" });

        fireEvent.change(input, { target: { value: "documentation" } });
        fireEvent.keyDown(input, { key: "ArrowDown" });
        fireEvent.keyDown(input, { key: "ArrowUp" });
        fireEvent.keyDown(input, { key: "Enter" });
        expect(items[0].onSelect).toHaveBeenCalled();
        expect(onQueryChange).toHaveBeenCalled();
    });

    it("supports clicking items and controlled open/query props", () => {
        const onOpenChange = vi.fn();
        const onQueryChange = vi.fn();
        const onSelect = vi.fn();
        const { rerender } = render(
            <CommandPalette
                items={[{ id: "one", label: "First", onSelect }]}
                open
                query=""
                onOpenChange={onOpenChange}
                onQueryChange={onQueryChange}
                title="Palette"
                description="Search commands"
            />,
        );

        const input = screen.getByRole("combobox", { name: "Palette" });
        fireEvent.change(input, { target: { value: "fir" } });
        expect(onQueryChange).toHaveBeenCalledWith("fir");
        fireEvent.mouseEnter(screen.getByRole("option", { name: /First/ }));
        fireEvent.click(screen.getByRole("option", { name: /First/ }));
        expect(onSelect).toHaveBeenCalled();
        expect(onOpenChange).toHaveBeenCalledWith(false);

        rerender(
            <CommandPalette
                items={[{ id: "one", label: "First" }]}
                open={false}
                onOpenChange={onOpenChange}
            />,
        );
        expect(screen.queryByRole("combobox")).toBeNull();
    });

    it("closes on overlay escape handling", async () => {
        const onOpenChange = vi.fn();
        render(
            <CommandPalette
                items={[{ id: "one", label: "First" }]}
                defaultOpen
                onOpenChange={onOpenChange}
            />,
        );
        await waitFor(() => expect(screen.getByRole("combobox")).toBeTruthy());
        fireEvent.keyDown(screen.getByRole("combobox"), { key: "Escape" });
    });
});
