import type { Key, ReactNode } from "react";
import { cn } from "../../lib/cn";

export type DataTableColumn<T> = {
  /** Unique id of the column. */
  key: string;
  header: ReactNode;
  cell: (row: T) => ReactNode;
  align?: "left" | "right" | "center";
  className?: string;
};

export type DataTableProps<T> = {
  columns: DataTableColumn<T>[];
  rows: T[];
  getRowKey: (row: T) => Key;
  /** Makes rows clickable (and focusable with the keyboard). */
  onRowClick?: (row: T) => void;
  /** Shown in place of the rows when there are none. */
  empty?: ReactNode;
  /** Visible caption, or a label for screen readers via `aria-label`. */
  caption?: ReactNode;
  "aria-label"?: string;
  className?: string;
};

const alignClass = { left: "text-left", right: "text-right", center: "text-center" } as const;

/** A simple, unsorted table. Filtering and paging belong to the page around it. */
export function DataTable<T>({
  columns,
  rows,
  getRowKey,
  onRowClick,
  empty,
  caption,
  className,
  "aria-label": ariaLabel,
}: DataTableProps<T>) {
  return (
    <div className={cn("overflow-x-auto", className)}>
      <table aria-label={ariaLabel} className="w-full border-collapse text-sm">
        {caption != null && <caption className="px-6 pb-3 text-left text-sm text-ink-muted">{caption}</caption>}
        <thead>
          <tr className="bg-surface-sunken/70 text-xs text-ink-muted">
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={cn("px-6 py-3 font-medium whitespace-nowrap", alignClass[col.align ?? "left"], col.className)}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-6 py-10">
                {empty ?? <p className="text-center text-ink-muted">No data</p>}
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr
                key={getRowKey(row)}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                onKeyDown={
                  onRowClick
                    ? (e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          onRowClick(row);
                        }
                      }
                    : undefined
                }
                tabIndex={onRowClick ? 0 : undefined}
                className={cn(
                  "border-t border-line",
                  onRowClick &&
                    "cursor-pointer outline-none transition-colors hover:bg-surface-sunken/60 focus-visible:bg-accent-soft",
                )}
              >
                {columns.map((col) => (
                  <td key={col.key} className={cn("px-6 py-3.5", alignClass[col.align ?? "left"], col.className)}>
                    {col.cell(row)}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
