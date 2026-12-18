import type { ReactNode } from 'react';
export interface CompareRow {
  label: ReactNode;
  left: ReactNode;
  right: ReactNode;
}

export function CompareTable({
  heading = 'Decision point',
  leftHeader,
  rightHeader,
  rows,
}: {
  heading?: string;
  leftHeader: string;
  rightHeader: string;
  rows: CompareRow[];
}) {
  return (
    <div className="comparison glass-card rounded-lg">
      <table>
        <thead>
          <tr>
            <th scope="col">{heading}</th>
            <th scope="col">{leftHeader}</th>
            <th scope="col">{rightHeader}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ label, left, right }, i) => (
            <tr key={i}>
              <th scope="row">{label}</th>
              <td data-title={leftHeader}>{left}</td>
              <td data-title={rightHeader}>{right}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
