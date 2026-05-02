export function formatCompactNumber(value: number): string {
  return new Intl.NumberFormat("tr-TR", { notation: "compact" }).format(value);
}

export function formatDateTR(iso: string): string {
  const d = new Date(iso);
  return new Intl.DateTimeFormat("tr-TR", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  }).format(d);
}
