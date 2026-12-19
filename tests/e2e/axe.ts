import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";

const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

interface AccessibilityOptions {
    disabledRules?: string[];
}

export async function expectNoAccessibilityViolations(
    page: Page,
    { disabledRules = [] }: AccessibilityOptions = {},
): Promise<void> {
    let builder = new AxeBuilder({ page }).withTags(WCAG_TAGS);

    if (disabledRules.length > 0) {
        builder = builder.disableRules(disabledRules);
    }

    const results = await builder.analyze();
    const violations = results.violations.map((violation) => ({
        id: violation.id,
        impact: violation.impact,
        help: violation.help,
        nodes: violation.nodes.map((node) => ({
            target: node.target.join(" "),
            summary: node.failureSummary,
        })),
    }));

    expect(violations).toEqual([]);
}
