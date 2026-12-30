import { cn } from '@/lib/cn';

/**
 * Responsive data table wrapper with guaranteed horizontal scroll box on phones.
 * @param {{ headers: { key: string, label: string, align?: 'left' | 'right' | 'center', className?: string }[],
 *   rows: any[], renderRow: (row: any, index: number) => import('react').ReactNode,
 *   empty?: import('react').ReactNode, className?: string }} props
 */
export function DataTable({ headers, rows, renderRow, empty, className }) {
  if (!rows || rows.length === 0) {
    return empty ?? null;
  }
  return (
    <div className={cn('relative overflow-x-auto rounded-xl border border-border bg-surface', className)}>
      <table className="w-full border-collapse text-left text-body">
        <thead>
          <tr className="border-b border-border bg-panel">
            {headers.map((h) => (
              <th
                key={h.key}
                scope="col"
                className={cn(
                  'whitespace-nowrap px-4 py-3 text-caption font-strong uppercase tracking-wide text-muted',
                  h.align === 'right' && 'text-right',
                  h.align === 'center' && 'text-center',
                  h.className,
                )}
              >
                {h.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((row, idx) => renderRow(row, idx))}
        </tbody>
      </table>
    </div>
  );
}
