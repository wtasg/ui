import * as React from "react";
import {
    BUTTON_PRIORITIES,
    BUTTON_SHAPES,
    BUTTON_SIZES,
    LEGACY_BUTTON_RADII,
    LEGACY_BUTTON_SIZES,
    LEGACY_BUTTON_VARIANTS,
} from "./button.constants";

export type ButtonShape = (typeof BUTTON_SHAPES)[number];
export type ButtonPriority = (typeof BUTTON_PRIORITIES)[number];
export type ButtonSize = (typeof BUTTON_SIZES)[number];

export type LegacyButtonVariant = (typeof LEGACY_BUTTON_VARIANTS)[number];
export type LegacyButtonSize = (typeof LEGACY_BUTTON_SIZES)[number];
export type LegacyButtonRadius = (typeof LEGACY_BUTTON_RADII)[number];

type ButtonElement = HTMLButtonElement | HTMLAnchorElement;

export interface ButtonCommonProps {
    /** Visible label or content rendered inside the button. */
    children?: React.ReactNode;
    /** Geometric shape of the button (`rectangle`, `square`, `round`, `circle`, `squircle`, `link`). */
    shape?: ButtonShape;
    /** Semantic emphasis level (`primary`, `secondary`, `tertiary`, `ghost`, `danger`, `success`, `warning`, `link`). */
    priority?: ButtonPriority;
    /** Visual size scale (`xs`, `sm`, `md`, `lg`, `xl`, plus legacy `default` and `icon`). */
    size?: ButtonSize | LegacyButtonSize;
    /** Disables interaction and sets `disabled` (or `aria-disabled` on links). */
    disabled?: boolean;
    /** Shows a loading spinner, marks `aria-busy`, and disables interaction. */
    loading?: boolean;
    /** Expands the button to fill the full width of its container. */
    fullWidth?: boolean;
    /** Renders the button as an anchor (`<a>`) element with sanitized URL validation. */
    href?: string;
    /** Target browsing context when rendered as a link (`href` set). */
    target?: React.HTMLAttributeAnchorTarget;
    /** Link relationship tokens; hardened automatically with `noopener noreferrer` for `_blank`. */
    rel?: string;
    /** Click handler invoked when the button or link is enabled. */
    onClick?: React.MouseEventHandler<ButtonElement>;
    /** Additional Tailwind or custom CSS classes merged into the button. */
    className?: string;
    /** Optional icon or element rendered before the label. */
    leftIcon?: React.ReactNode;
    /** Optional icon or element rendered after the label. */
    rightIcon?: React.ReactNode;
    /** Accessible label override, useful for icon-only buttons. */
    ariaLabel?: string;
    /**
     * Legacy visual style alias mapped to `priority`.
     * @deprecated Use `priority` instead. Legacy aliases are mapped for
     * backwards compatibility and will be removed in a future major version.
     */
    variant?: ButtonPriority | LegacyButtonVariant;
    /**
     * Legacy border radius alias mapped to `shape`.
     * @deprecated Use `shape` instead. Legacy radii are mapped for backwards
     * compatibility and will be removed in a future major version.
     */
    radius?: LegacyButtonRadius;
    /** Merges button styles and behavior directly onto its single React element child via Radix Slot. */
    asChild?: boolean;
}

export type ButtonProps = ButtonCommonProps &
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonCommonProps> &
    Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonCommonProps>;

export interface ButtonLinkProps extends Omit<ButtonProps, "href"> {
    /** Destination URL for the styled link button (validated before rendering). */
    href: string;
}

export interface IconButtonProps extends Omit<ButtonProps, "children"> {
    /** Icon element rendered inside the square/circle icon button. */
    icon?: React.ReactNode;
    /** Alternative accessible content when not passing `icon`. */
    children?: React.ReactNode;
}

export interface ButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
    /** Grouped `Button` elements rendered side-by-side with attached borders. */
    children: React.ReactNode;
}
