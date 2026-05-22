import type { TableFullResponse } from "@catwallon/pgview-types";

export function formatCopyValue(
  col: TableFullResponse["columns"][number] | undefined,
  value: unknown,
): string {
  const type = col?.type;

  if (type === "json" || type === "jsonb") {
    return JSON.stringify(value);
  }

  if (col?.isArray && Array.isArray(value)) {
    return JSON.stringify(value);
  }

  return String(value);
}
