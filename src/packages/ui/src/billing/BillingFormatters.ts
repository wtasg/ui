/** Billing cadence supported by subscription pricing and usage components. */
export type BillingInterval = "day" | "week" | "month" | "year";

/** Options for formatting monetary values with `Intl.NumberFormat`. */
export interface FormatCurrencyOptions {
    /** ISO 4217 currency code. Defaults to `"USD"`. */
    currency?: string;
    /** BCP 47 locale used for grouping, symbols, and separators. Defaults to `"en-US"`. */
    locale?: string;
    /** Minimum number of fraction digits to display. */
    minimumFractionDigits?: number;
    /** Maximum number of fraction digits to display. */
    maximumFractionDigits?: number;
}

const ZERO_DECIMAL_CURRENCIES = new Set([
    "BIF",
    "CLP",
    "DJF",
    "GNF",
    "JPY",
    "KMF",
    "KRW",
    "MGA",
    "PYG",
    "RWF",
    "UGX",
    "VND",
    "VUV",
    "XAF",
    "XOF",
    "XPF",
]);

const THREE_DECIMAL_CURRENCIES = new Set(["BHD", "JOD", "KWD", "OMR", "TND"]);

const ISO_DATE_ONLY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Format a major-unit amount as localized currency. Non-finite amounts render
 * as zero so callers never surface `NaN` in billing summaries.
 */
export function formatCurrency(
    amount: number,
    {
        currency = "USD",
        locale = "en-US",
        minimumFractionDigits,
        maximumFractionDigits,
    }: FormatCurrencyOptions = {},
): string {
    return new Intl.NumberFormat(locale, {
        style: "currency",
        currency,
        minimumFractionDigits,
        maximumFractionDigits,
    }).format(Number.isFinite(amount) ? amount : 0);
}

/**
 * Return how many minor units make up one major unit for a Stripe currency.
 * Stripe uses 1 for zero-decimal currencies, 1000 for three-decimal currencies,
 * and 100 for all other currencies.
 */
export function getStripeCurrencyMultiplier(currency = "USD"): number {
    const normalized = currency.toUpperCase();
    if (ZERO_DECIMAL_CURRENCIES.has(normalized)) {
        return 1;
    }
    if (THREE_DECIMAL_CURRENCIES.has(normalized)) {
        return 1000;
    }
    return 100;
}

/**
 * Format an amount expressed in Stripe's smallest currency unit (for example,
 * cents for USD) using the correct currency multiplier.
 */
export function formatStripeAmount(
    amountInMinorUnits: number,
    options: FormatCurrencyOptions = {},
): string {
    const currency = options.currency ?? "USD";
    const multiplier = getStripeCurrencyMultiplier(currency);
    const majorUnits = Number.isFinite(amountInMinorUnits) ? amountInMinorUnits / multiplier : 0;
    return formatCurrency(majorUnits, { ...options, currency });
}

/**
 * Format a billing interval with an optional repetition count, such as
 * `"month"` or `"3 months"`.
 */
export function formatBillingInterval(interval: BillingInterval, count = 1): string {
    const normalizedCount = Number.isFinite(count) && count >= 1 ? Math.floor(count) : 1;
    return normalizedCount === 1 ? interval : `${normalizedCount} ${interval}s`;
}

function toBillingDate(value: string | number | Date): Date {
    if (value instanceof Date) {
        return value;
    }
    if (typeof value === "number") {
        // Stripe timestamps are Unix seconds rather than milliseconds.
        return new Date(value * 1000);
    }
    if (typeof value === "string" && ISO_DATE_ONLY_PATTERN.test(value)) {
        const [year = 1970, month = 1, day = 1] = value.split("-").map(Number);
        const date = new Date(0);
        date.setFullYear(year, month - 1, day);
        date.setHours(0, 0, 0, 0);
        if (
            date.getFullYear() !== year ||
            date.getMonth() !== month - 1 ||
            date.getDate() !== day
        ) {
            return new Date(Number.NaN);
        }
        return date;
    }
    return new Date(value);
}

/**
 * Format a subscription or invoice date as a localized human-readable string.
 * Numeric values are interpreted as Unix timestamps in seconds, matching
 * Stripe. Invalid dates render as an em dash.
 */
export function formatBillingDate(
    value: string | number | Date,
    locale = "en-US",
    options: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric" },
): string {
    const date = toBillingDate(value);
    if (Number.isNaN(date.getTime())) {
        return "—";
    }
    return new Intl.DateTimeFormat(locale, options).format(date);
}
