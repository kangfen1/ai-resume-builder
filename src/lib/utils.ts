import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateId(): string {
  return crypto.randomUUID();
}

export function formatDate(dateStr: string, locale: "zh" | "en" = "zh"): string {
  if (!dateStr) return "";
  if (locale === "zh") {
    const [y, m] = dateStr.split("-");
    return `${y}年${parseInt(m)}月`;
  }
  const date = new Date(dateStr);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${months[date.getMonth()]} ${date.getFullYear()}`;
}

export function formatDateRange(
  start: string,
  end: string | null,
  locale: "zh" | "en" = "zh"
): string {
  const s = formatDate(start, locale);
  const e = end ? formatDate(end, locale) : locale === "zh" ? "至今" : "Present";
  return `${s} - ${e}`;
}
