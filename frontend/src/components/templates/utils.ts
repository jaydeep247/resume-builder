export function compactParts(parts: Array<string | undefined | null>, separator = " • ") {
  return parts.filter((part): part is string => Boolean(part && part.trim())).join(separator);
}

export function formatRange(startDate: string, endDate: string) {
  if (startDate && endDate) {
    return `${startDate} — ${endDate}`;
  }

  if (startDate) {
    return startDate;
  }

  return endDate;
}
